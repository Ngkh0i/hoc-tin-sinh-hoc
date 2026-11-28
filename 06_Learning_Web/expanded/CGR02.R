# CGR02 · Đọc tín hiệu ChIP-seq theo chiều phiên mã
# Mở tệp bằng UTF-8. Chạy lần lượt trong R hoặc RStudio.
# Dữ liệu mô phỏng của khóa học.

# Đặt câu hỏi trên hai track cùng thang
# Mỗi dòng của tx là một transcript trên cùng chrDemo, theo BED.
tx <- data.frame(id = c("A", "B"), start = c(100L, 180L),
                 end = c(120L, 202L), strand = c("+", "-"))
track <- data.frame(
  pos   = c(96:103, 198:205),
  chip  = c(1, 3, 3, 5, 8, 12, 5, 7,   3, 5, 8, 10, 3, 5, 1, 3),
  input = c(1, 1, 1, 3, 2,  4, 2, 2,   1, 3, 2,  4, 2, 2, 1, 1)
)
stopifnot(!anyDuplicated(track$pos), !anyDuplicated(tx$id),
          all(tx$start < tx$end), all(tx$strand %in% c("+", "-")))
print(track[track$pos %in% c(100, 101, 200, 201), ])

# Đặt trục 0 ở base đầu tiên của transcript
offsets <- -4:3
base_at <- function(tx_row, r) {
  if (tx_row$strand == "+") {
    return(tx_row$start + r)
  }
  tx_row$end - 1L - r
}
pos_A <- base_at(tx[1, ], offsets)
pos_B <- base_at(tx[2, ], offsets)
print(rbind(r = offsets, A = pos_A, B = pos_B))
stopifnot(pos_A[offsets == 0] == 100L, pos_B[offsets == 0] == 201L)

# Tính bằng tay một cột rồi dựng ma trận trong R
bin_names <- c("[-4,-2)", "[-2,0)", "[0,2)", "[2,4)")
signal_bins <- function(pos, track) {
  hit <- match(pos, track$pos)
  diff <- track$chip[hit] - track$input[hit]
  base_pairs <- matrix(diff, ncol = 2, byrow = TRUE)
  setNames(rowMeans(base_pairs), bin_names)
}
scores <- rbind(A = signal_bins(pos_A, track),
                B = signal_bins(pos_B, track))
profile <- colMeans(scores)
print(scores)
print(profile)
stopifnot(all(scores["A", ] == c(1, 2, 7, 4)),
          all(scores["B", ] == c(1, 2, 6, 2)),
          all(profile == c(1, 2, 6.5, 3)))

# Vẽ kết quả và thử đọc sai chiều
wrong <- colMeans(rbind(scores["A", ], rev(scores["B", ])))
centres <- c(-3, -1, 1, 3)
plot(centres, profile, type = "o", pch = 16, lwd = 2, col = "#226456",
     xlab = "Khoảng cách tới biên TSS (bp)", ylab = "ChIP − input (đv)",
     ylim = range(0, profile, wrong), xaxt = "n")
axis(1, at = centres)
abline(v = 0, lty = 3, col = "grey45")
lines(centres, wrong, type = "o", pch = 1, lty = 2, col = "#984a27")
legend("topleft", c("Theo chiều phiên mã", "Bỏ qua chiều"),
       col = c("#226456", "#984a27"), pch = c(16, 1), lty = 1:2, bty = "n")
stopifnot(all(wrong == c(1.5, 4, 4.5, 2.5)))

# Đếm số TSS còn góp mặt
partial <- subset(track, pos != 200)
incomplete <- rbind(A = signal_bins(pos_A, partial),
                    B = signal_bins(pos_B, partial))
n_tss <- colSums(!is.na(incomplete))
observed <- colSums(incomplete, na.rm = TRUE) / ifelse(n_tss > 0, n_tss, NA)
print(rbind(n_TSS = n_tss, mean_delta = observed))
stopifnot(n_tss[3] == 1, observed[3] == 7, is.na(incomplete["B", 3]))

# Tự luyện
# Nếu biên 5′ của C mạch âm nằm tại 302, những base nào thuộc ô [−2,0) của C, theo thứ tự đọc?
# Giữ nguyên dữ liệu gốc và tăng input tại base 201 từ 4 lên 8 đv. Ô [0,2) của A, của B và của trung bình mới bằng bao nhiêu?
# Một đồng nghiệp điền 0 cho base 200 bị thiếu ở track hiệu rồi cho B góp mặt như một ô đủ. Đường trung bình ở [0,2) thay đổi ra sao? Nếu cả A và B đều thiếu một base trong ô ấy thì ghi gì theo quy ước của bài?
