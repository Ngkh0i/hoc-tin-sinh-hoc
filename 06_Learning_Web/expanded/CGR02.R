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

# Cơ bản
# Nếu biên 5′ của C mạch âm nằm tại 302, những base nào thuộc ô [−2,0) của C, theo thứ tự đọc?
# Ô [−2,0) chứa hai khoảng cách r bằng −2 và −1 bp. Trên mạch âm, base đầu phiên mã ở 302 − 1 = 301 theo tọa độ 0-based. Điền từng r vào 301 − r, được 303 rồi 302 theo chiều đọc. Vị trí 301 ứng với r = 0, là base đầu của ô kế.
local({
  # BED có biên phải mở. Với mạch âm, base đầu tiên nằm tại end - 1.
  # Tọa độ start = 280 xác định đầu kia của transcript; phép tính dưới dùng end.
  C <- data.frame(id = "C", start = 280L, end = 302L, strand = "-")
  r <- c(-2L, -1L, 0L)
  pos <- base_at(C, r)
  print(data.frame(khoang_cach_bp = r, vi_tri_0_based = pos,
                   trong_o = r >= -2 & r < 0))
  stopifnot(all(pos[r < 0] == c(303, 302)), pos[r == 0] == 301)
})

# Vận dụng
# Giữ nguyên dữ liệu gốc và tăng input tại base 201 từ 4 lên 8 đv. Ô [0,2) của A, của B và của trung bình mới bằng bao nhiêu?
# Ở A, hai hiệu 8 − 2 = 6 và 12 − 4 = 8 cho trung bình 7 đv như cũ. Ở B, đọc base 201 rồi 200. Hiệu lần lượt là 10 − 8 = 2 và 8 − 2 = 6, nên B còn 4 đv. Cho mỗi TSS một trọng số bằng nhau, ta được (7 + 4)/2 = 5,5 đv, thấp hơn 1 đv so với mức gốc 6,5.
local({
  # Giữ bản gốc để so sánh trước và sau thay đổi một giá trị nền.
  moi <- track
  moi$input[moi$pos == 201] <- 8
  base_B <- moi[match(pos_B[offsets %in% c(0, 1)], moi$pos), ]
  base_B$hieu <- base_B$chip - base_B$input
  print(base_B)
  o <- "[0,2)"
  a <- unname(signal_bins(pos_A, moi)[o])
  b <- unname(signal_bins(pos_B, moi)[o])
  print(rbind(truoc = c(A = scores["A", o], B = scores["B", o], mean(profile[o])),
              sau = c(A = a, B = b, trung_binh = mean(c(a, b)))))
  stopifnot(all(base_B$hieu == c(2, 6)), a == 7, b == 4, mean(c(a, b)) == 5.5)
})

# Nâng cao
# Một đồng nghiệp điền 0 cho base 200 bị thiếu ở track hiệu rồi cho B góp mặt như một ô đủ. Đường trung bình ở [0,2) thay đổi ra sao? Nếu cả A và B đều thiếu một base trong ô ấy thì ghi gì theo quy ước của bài?
# Dữ liệu đủ cho A = 7, B = 6 và trung bình = 6,5 đv. Điền 0 vào hiệu ở base 200 khiến B thành (6 + 0)/2 = 3 và trung bình thành (7 + 3)/2 = 5 đv, n = 2. Nếu base 200 thiếu, quy ước đủ hai base loại ô B. A còn 7 đv nên trung bình bằng 7, n = 1. Khi A và B đều thiếu một base, ghi NA, n = 0. Chênh lệch giữa hai cách xử lý đến từ dữ kiện và mẫu số được dùng.
local({
  # Mỗi ô của một TSS phải đủ hai base. Đếm số TSS có ô hợp lệ trước khi gộp.
  o <- "[0,2)"
  tinh <- function(bang) {
    ab <- c(A = unname(signal_bins(pos_A, bang)[o]),
            B = unname(signal_bins(pos_B, bang)[o]))
    n <- sum(!is.na(ab))
    c(ab, n = n, TB = if (n) sum(ab, na.rm = TRUE)/n else NA_real_)
  }
  # Thử quy ước sai: đặt ChIP bằng input ở 200 để hiệu tại đó đúng bằng 0.
  dien_0 <- track
  i <- match(200, dien_0$pos)
  dien_0$chip[i] <- dien_0$input[i]
  bang <- rbind(goc = tinh(track), dien_0 = tinh(dien_0),
                thieu_B = tinh(subset(track, pos != 200)),
                thieu_AB = tinh(subset(track, !(pos %in% c(100, 200)))))
  print(bang)
  stopifnot(all(bang[, "n"] == c(2, 2, 1, 0)),
            all(bang[1:3, "TB"] == c(6.5, 5, 7)), is.na(bang[4, "TB"]))

  # Ba điểm có số đo. Ở cột cuối, chữ NA đánh dấu trường hợp thiếu cả hai.
  plot(1:4, bang[, "TB"], type = "p", pch = 19, xaxt = "n", ylim = c(0, 8),
       xlab = "", ylab = "ChIP trừ input (đv)", col = "#226456")
  axis(1, 1:4, c("Gốc", "Điền 0", "Thiếu B", "Thiếu A + B"))
  text(1:3, bang[1:3, "TB"], labels = bang[1:3, "TB"], pos = 3)
  text(4, 4, "NA (n = 0)")
})

# Tự kiểm cuối bài
# Trên track gốc, chỉ tăng ChIP ở base 100 từ 8 lên 12 đv. Nhập trung bình mới của hai TSS trong ô [0,2).
# Ô [0,2) của A tăng từ 7 lên 9 vì một trong hai base tăng 4 đv. B vẫn là 6. Trung bình theo hai TSS bằng (9+6)/2=7,5 đv. Khi giải thích được hai lần chia 2 và chỉ đúng các base đã dùng, bạn có thể chuyển sang bài gộp tỷ lệ ở HP30.
local({
  # Chỉ ChIP tại base 100 thay đổi. In các base của A theo chiều phiên mã.
  moi <- track
  moi$chip[moi$pos == 100] <- 12
  cap <- moi[match(pos_A[offsets %in% c(0, 1)], moi$pos), ]
  cap$hieu <- cap$chip - cap$input
  print(cap)
  ab <- c(A = unname(signal_bins(pos_A, moi)["[0,2)"]),
          B = unname(signal_bins(pos_B, moi)["[0,2)"]))
  print(c(ab, trung_binh = mean(ab)))
  stopifnot(all(cap$hieu == c(10, 8)), all(ab == c(9, 6)), mean(ab) == 7.5)
})
