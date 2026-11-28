# GSE52778: mô hình số đếm có ghép cặp theo dòng tế bào.
# Rscript phan-tich-deseq2.R ket-qua-deseq2
args <- commandArgs(trailingOnly = TRUE)
if (length(args) > 1L) stop("Cú pháp: Rscript phan-tich-deseq2.R [thu_muc_moi]")
out_dir <- if (length(args)) args[[1L]] else "ket-qua-deseq2"
if (file.exists(out_dir)) stop("Thư mục đầu ra đã tồn tại. Hãy đặt tên mới cho lần chạy.")

for (pkg in c("DESeq2", "airway", "SummarizedExperiment")) {
    if (!requireNamespace(pkg, quietly = TRUE)) {
        stop("Thiếu gói ", pkg, ". Xem RNAseq-DESeq2.md để cài.")
    }
}
suppressPackageStartupMessages(library(DESeq2))
data("airway", package = "airway")
raw <- SummarizedExperiment::assay(airway)
samples <- as.data.frame(SummarizedExperiment::colData(airway))
expected_runs <- c("SRR1039508", "SRR1039509", "SRR1039512", "SRR1039513",
                   "SRR1039516", "SRR1039517", "SRR1039520", "SRR1039521")
stopifnot(
    nrow(raw) > 50000L, ncol(raw) == 8L,
    !anyDuplicated(rownames(raw)), !is.null(rownames(raw)),
    !anyNA(raw), all(raw >= 0), all(raw == floor(raw)),
    setequal(colnames(raw), expected_runs),
    !anyDuplicated(samples$Run), setequal(as.character(samples$Run), expected_runs)
)
rownames(samples) <- as.character(samples$Run)
samples <- samples[colnames(raw), , drop = FALSE]
stopifnot(identical(rownames(samples), colnames(raw)))
samples$cell <- factor(as.character(samples$cell))
samples$dex <- factor(as.character(samples$dex), levels = c("untrt", "trt"))

# Đối chiếu nhãn với bảng nguồn OMRF B.3 theo ID, độc lập với thứ tự hàng.
expected_cells <- rep(c("N61311", "N052611", "N080611", "N061011"), each = 2L)
stopifnot(
    identical(as.character(samples[expected_runs, "cell"]), expected_cells),
    identical(as.character(samples[expected_runs, "dex"]), rep(c("untrt", "trt"), 4L)),
    all(table(samples$cell, samples$dex) == 1L)
)

# Giữ các gene có tất cả số đếm bằng 0 để xem kết quả NA trên chính các hàng này.
dds <- DESeqDataSetFromMatrix(countData = raw, colData = samples, design = ~ cell + dex)
dds <- DESeq(dds)
alpha <- 0.05
forward <- results(dds, contrast = c("dex", "trt", "untrt"), alpha = alpha,
                   pAdjustMethod = "BH")
reverse <- results(dds, contrast = c("dex", "untrt", "trt"), alpha = alpha,
                   pAdjustMethod = "BH")

# Ba phép kiểm: đếm thô từ nguồn công khai, gene vắng ở mọi mẫu, đổi chiều contrast.
check_gene <- "ENSG00000000003"
zero_gene <- "ENSG00000000005"
stopifnot(
    all(raw[check_gene, expected_runs[1:2]] == c(679, 448)),
    all(raw[zero_gene, ] == 0),
    nrow(forward) == nrow(raw), identical(rownames(forward), rownames(raw)),
    forward[zero_gene, "baseMean"] == 0, is.na(forward[zero_gene, "pvalue"]),
    is.na(forward[zero_gene, "padj"]), forward[check_gene, "lfcSE"] > 0,
    forward[check_gene, "log2FoldChange"] < 0, is.finite(forward[check_gene, "padj"])
)
paired <- is.finite(forward$log2FoldChange) & is.finite(reverse$log2FoldChange)
adjusted <- forward$padj[is.finite(forward$padj)]
stopifnot(sum(paired) > 0, length(adjusted) > 0, all(adjusted >= 0 & adjusted <= 1),
          max(abs(forward$log2FoldChange[paired] + reverse$log2FoldChange[paired])) < 1e-6)

if (!dir.create(out_dir, recursive = TRUE)) stop("Không tạo được thư mục đầu ra.")
results_table <- data.frame(gene_id = rownames(forward), as.data.frame(forward),
                            row.names = NULL, check.names = FALSE)
write.table(results_table, file.path(out_dir, "gene-trt-so-voi-untrt.tsv"),
            sep = "\t", quote = FALSE, row.names = FALSE, na = "NA")
sample_table <- data.frame(run_id = rownames(samples), cell = samples$cell,
                           dex = samples$dex, assigned = colSums(raw),
                           size_factor = sizeFactors(dds), row.names = NULL)
write.table(sample_table, file.path(out_dir, "thu-vien.tsv"), sep = "\t",
            quote = FALSE, row.names = FALSE)

# Một điểm biểu diễn một gene. DESeq2 dùng baseMean trên trục hoành.
grDevices::pdf(file.path(out_dir, "MA-plot.pdf"), width = 7, height = 5)
plotMA(forward, alpha = alpha, main = "airway: dex trt / untrt")
anchor <- forward[check_gene, ]
graphics::points(anchor$baseMean, anchor$log2FoldChange, pch = 21,
                 cex = 1.4, bg = "#FFD28D", col = "#332A25")
graphics::legend("bottomright", legend = check_gene, pch = 21,
                 pt.bg = "#FFD28D", col = "#332A25", bty = "n")
invisible(grDevices::dev.off())

record <- c(
    "Dataset: GEO GSE52778; Bioconductor airway; data('airway')",
    paste("UTC:", format(Sys.time(), tz = "UTC", usetz = TRUE)),
    paste("Command:", paste(commandArgs(), collapse = " ")),
    paste("airway:", as.character(packageVersion("airway"))),
    paste("DESeq2:", as.character(packageVersion("DESeq2"))),
    "Design: ~ cell + dex; Wald; contrast dex trt / untrt; BH; alpha 0.05",
    paste("Input genes:", nrow(raw), "runs:", ncol(raw)),
    paste("Finite padj:", length(adjusted), "padj < 0.05:", sum(adjusted < alpha)),
    "Checks passed: known counts, sample IDs and pairs, zero gene, reciprocal contrast.",
    capture.output(sessionInfo())
)
writeLines(record, file.path(out_dir, "phien-chay.txt"), useBytes = TRUE)
print(results_table[results_table$gene_id == check_gene, ])
message("Đã lưu bảng, hình MA và thông tin phiên vào ", normalizePath(out_dir))
