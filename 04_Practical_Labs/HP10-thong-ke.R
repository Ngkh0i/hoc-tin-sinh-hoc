# HP10 · Sáu cây, hai điều kiện và ảnh hưởng lô
# Thực hành R cơ bản, không cần cài gói bổ sung. Dữ liệu do Hub tự tạo.
#
# Trong RStudio: mở tệp, bấm Source, rồi gọi run_hp10("HP10-sau-cay.pdf").
# Dòng lệnh: Rscript HP10-thong-ke.R "HP10-sau-cay.pdf"
# Đường dẫn PDF do bạn chọn. Nếu bỏ tham số, script dùng thư mục tạm của R.
# Trước khi chạy: tự dự đoán trung bình A, trung bình B, B − A và số mẫu.
# Lưu lại biểu đồ, bốn dự đoán và một câu về điều thiết kế chưa cho phép kết luận.

run_hp10 <- function(plot_path = tempfile("HP10-sau-cay-", fileext = ".pdf")) {
  if (!dir.exists(dirname(plot_path))) {
    stop("Thư mục lưu hình chưa tồn tại: ", dirname(plot_path))
  }

  # 1. Mỗi hàng dưới đây là một cây độc lập với một giá trị tín hiệu quy ước.
  d <- data.frame(
    plant = c("A1", "A2", "A3", "B1", "B2", "B3"),
    condition = factor(rep(c("A", "B"), each = 3), levels = c("A", "B")),
    value = c(2, 3, 4, 4, 5, 6)
  )
  stopifnot(!anyDuplicated(d$plant), nrow(d) == 6L)
  group_means <- tapply(d$value, d$condition, mean)
  observed <- unname(group_means["B"] - group_means["A"])
  fit <- lm(value ~ condition, data = d,
            contrasts = list(condition = "contr.treatment"))
  stopifnot(isTRUE(all.equal(unname(coef(fit)), c(3, 2))),
            isTRUE(all.equal(unname(coef(fit)["conditionB"]), observed)))
  print(d, row.names = FALSE)
  print(group_means)
  cat("Mốc A =", unname(coef(fit)[1]), "| Hệ số B - A =", observed, "\n")

  # 2. Hình giữ sáu điểm. Các độ lệch nhỏ theo trục ngang chỉ giúp tách nhãn.
  # Nhãn tiếng Anh tương thích với phông mặc định của thiết bị PDF base R.
  pdf(plot_path, width = 6, height = 4.3, useDingbats = FALSE)
  tryCatch({
    positions <- as.numeric(d$condition) + rep(c(-0.07, 0, 0.07), 2)
    plot(positions, d$value, xlim = c(0.55, 2.45), ylim = c(1.5, 6.8),
         xaxt = "n", pch = c(16, 17)[d$condition], cex = 1.35,
         col = c("#27634C", "#8D412F")[d$condition],
         xlab = "Condition", ylab = "Signal (arbitrary units)",
         main = "One point per plant")
    axis(1, at = 1:2, labels = levels(d$condition))
    segments(1:2 - 0.27, group_means, 1:2 + 0.27, group_means,
             col = "grey40", lty = 2)
    text(positions, d$value, labels = d$plant, pos = 3, cex = 0.8)
    legend("topleft", legend = "Group mean", lty = 2, col = "grey40", bty = "n")
  }, finally = dev.off())
  stopifnot(file.info(plot_path)$size > 0)
  cat("Hình sáu điểm:", normalizePath(plot_path, mustWork = TRUE), "\n")

  # 3. Phép đếm này giả định gán nhãn tự do cho sáu cây theo thiết kế gốc.
  # Các cây có cùng giá trị 4 vẫn chiếm hai vị trí độc lập trong phép đếm.
  differences <- combn(seq_len(nrow(d)), 3, FUN = function(group_a) {
    mean(d$value[-group_a]) - mean(d$value[group_a])
  })
  extreme <- sum(abs(differences) >= abs(observed))
  permutation_p <- extreme / length(differences)
  stopifnot(length(differences) == 20L, extreme == 4L, permutation_p == 0.2)
  cat("Theo giả định có thể đổi nhãn: p hai phía =", extreme, "/",
      length(differences), "=", permutation_p, "\n")

  # 4. Đổi giả định: máy đo tất cả A ở lô 1, tất cả B ở lô 2.
  d$batch <- factor(rep(c("L1", "L2"), each = 3))
  print(xtabs(~ condition + batch, data = d))
  fit_confounded <- lm(value ~ condition + batch, data = d,
                       contrasts = list(condition = "contr.treatment",
                                        batch = "contr.treatment"))
  design <- model.matrix(fit_confounded)
  print(design[, c("conditionB", "batchL2")])
  stopifnot(all(design[, "conditionB"] == design[, "batchL2"]),
            qr(design)$rank == 2L, ncol(design) == 3L,
            sum(is.na(coef(fit_confounded))) == 1L)
  cat("Ma trận thiết kế có", ncol(design), "cột, hạng", qr(design)$rank,
      ". Cột nhóm B trùng cột lô L2.\n")
  cat("Chênh lệch mô tả vẫn là 2. Hiệu ứng riêng của nhóm và lô chưa ước lượng được.\n")

  # 5. Bài chuyển giao: dự đoán có bao nhiêu cây, bao nhiêu phép đo và B - A.
  # Mỗi cây được đọc hai lần. Hai lô đều có một cây A và một cây B.
  transfer <- data.frame(
    plant = rep(c("A1", "A2", "B1", "B2"), each = 2),
    condition = factor(rep(c("A", "A", "B", "B"), each = 2), levels = c("A", "B")),
    batch = factor(rep(c("L1", "L2", "L2", "L1"), each = 2)),
    value = c(2, 4, 4, 6, 6, 8, 8, 10)
  )
  plants <- aggregate(value ~ plant + condition + batch, data = transfer, FUN = mean)
  fit_balanced <- lm(value ~ condition + batch, data = plants,
                     contrasts = list(condition = "contr.treatment",
                                      batch = "contr.treatment"))
  print(plants[order(plants$plant), ], row.names = FALSE)
  print(xtabs(~ condition + batch, data = plants))
  stopifnot(nrow(transfer) == 8L, nrow(plants) == 4L,
            all(xtabs(~ condition + batch, data = plants) == 1),
            qr(model.matrix(fit_balanced))$rank == 3L,
            isTRUE(all.equal(unname(coef(fit_balanced)["conditionB"]), 4)))
  cat("Chuyển giao: tám phép đo từ bốn cây, B - A = 4; ma trận hạng đầy đủ.\n")
  cat("Tự giải thích: nếu nhân đôi các hàng phép đo, số cây và hạng thiết kế cũ đổi ra sao?\n")

  invisible(list(means = group_means, difference = observed, permutation_p = permutation_p,
                 confounded_rank = qr(design)$rank, transfer_plants = plants,
                 balanced_fit = fit_balanced, figure = plot_path))
}

if (sys.nframe() == 0L) {
  args <- commandArgs(trailingOnly = TRUE)
  if (length(args) > 1L) stop("Dùng Rscript HP10-thong-ke.R [duong-dan-hinh.pdf]")
  if (length(args) == 1L) {
    run_hp10(args[1])
  } else {
    run_hp10()
  }
}
