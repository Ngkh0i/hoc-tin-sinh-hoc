# CGR03 · Đọc bản đồ nhiệt biểu hiện theo từng gene
# Mở tệp bằng UTF-8. Chạy lần lượt trong R hoặc RStudio.
# Dữ liệu mô phỏng của khóa học.

# Từ điểm PCA trở lại từng ô biểu hiện
tpm <- rbind(
  G1 = c(3, 3, 15, 15),
  G2 = c(63, 63, 255, 255),
  G3 = c(7, 31, 7, 31),
  G4 = c(15, 15, 15, 15)
)
colnames(tpm) <- c("S1", "S2", "S3", "S4")

# Phiếu mẫu có thứ tự khác với thứ tự cột của ma trận.
mau <- data.frame(id = c("S3", "S1", "S4", "S2"),
                  dieu_kien = c("B", "A", "B", "A"),
                  lo = c("X", "X", "Y", "Y"))
stopifnot(!anyDuplicated(mau$id), !anyDuplicated(colnames(tpm)),
          setequal(mau$id, colnames(tpm)), all(is.finite(tpm)), all(tpm >= 0))
mau <- mau[match(colnames(tpm), mau$id), , drop = FALSE]
stopifnot(identical(mau$id, colnames(tpm)))

bieu_hien <- log2(tpm + 1)
print(bieu_hien)

# Tính tay màu của một ô và xử lý hàng phẳng
trung_binh <- rowMeans(bieu_hien)
do_lech <- apply(bieu_hien, 1, sd)
giu <- do_lech > 0
cat("Gene có SD = 0:", names(do_lech)[!giu], "\n")

do_lech_tam <- sweep(bieu_hien[giu, , drop = FALSE], 1,
                     trung_binh[giu], "-")
z <- sweep(do_lech_tam, 1, do_lech[giu], "/")
stopifnot(all(abs(rowMeans(z)) < 1e-10),
          all(abs(apply(z, 1, sd) - 1) < 1e-10),
          abs(z["G1", "S1"] + sqrt(3)/2) < 1e-10)
print(round(z, 3))

# Vẽ bản đồ theo trật tự mẫu đã định
ve_nhiet <- function(z_mat, phieu) {
  stopifnot(identical(colnames(z_mat), phieu$id), all(is.finite(z_mat)))
  n <- ncol(z_mat)
  m <- nrow(z_mat)
  nguoc <- seq.int(m, 1)
  mau_nhiet <- grDevices::colorRampPalette(c("#a06849", "#fff3d9", "#528677"))(101)
  bien <- max(1, abs(z_mat))
  cu <- par(mar = c(4, 4, 4, 2))
  on.exit(par(cu))
  image(seq_len(n), seq_len(m), t(z_mat[nguoc, , drop = FALSE]),
        zlim = c(-bien, bien), col = mau_nhiet, axes = FALSE,
        xlab = "", ylab = "", main = "Điểm z theo từng gene")
  axis(1, seq_len(n), paste0(phieu$id, "\n", phieu$dieu_kien, " / ", phieu$lo),
       tick = FALSE, line = -0.1)
  axis(2, seq_len(m), rownames(z_mat)[nguoc], las = 1, tick = FALSE)
  for (j in seq_len(n)) {
    text(rep(j, m), seq_len(m), sprintf("%+.2f", z_mat[nguoc, j]), col = "#211b17")
  }
  mtext("Mẫu · điều kiện / lô", side = 1, line = 2.7)
  mtext(sprintf("Nâu: −%.2f     Kem: 0     Xanh: +%.2f", bien, bien),
        side = 3, line = 0.2, cex = 0.85)
}
ve_nhiet(z, mau)

# Đổi cách xếp cột để kiểm vai trò của lô
thu_tu <- order(mau$lo, mau$dieu_kien)
z_theo_lo <- z[, thu_tu, drop = FALSE]
phieu_theo_lo <- mau[thu_tu, , drop = FALSE]
stopifnot(identical(colnames(z_theo_lo), phieu_theo_lo$id),
          identical(unname(z_theo_lo["G3", ] > 0), c(FALSE, FALSE, TRUE, TRUE)),
          identical(z_theo_lo[, match(colnames(z), colnames(z_theo_lo))], z))
print(phieu_theo_lo, row.names = FALSE)
print(round(z_theo_lo["G3", ], 3))

# Tự luyện
# Đổi ô S4 của G1 từ 15 TPM thành 7 TPM trong bản sao bảng. Giá trị log₂(TPM+1) ở ô đó và trung bình log của G1 mới bằng bao nhiêu?
# Thêm S5 có mức log của G1 bằng 3 vào hàng gốc 2, 2, 4, 4. Ô S1 có còn cùng điểm z không? Viết hai đại lượng đổi và một đại lượng giữ nguyên.
# Giữ ma trận biểu hiện và thay phiếu mẫu để S1,S2 đều ở lô X, S3,S4 đều ở lô Y. Lập bảng điều kiện × lô, nêu hai cách giải thích dải màu G1 rồi đề xuất cách thu mẫu cho đợt tiếp theo.
