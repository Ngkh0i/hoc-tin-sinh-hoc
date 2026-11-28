# CGR01 · Ghép đúng mẫu khi đọc bảng đếm bằng R
# Mở tệp bằng UTF-8. Chạy lần lượt trong R hoặc RStudio.
# Dữ liệu mô phỏng của khóa học.

# Đọc hai bảng và nhận diện đơn vị
dem_tsv <- paste(
  "gene\tM01\tM02\tM03\tM04",
  "GA\t8\t12\t30\t34",
  "GB\t42\t38\t20\t16",
  "GC\t10\t10\t10\t10",
  sep = "\n"
)
mau_tsv <- paste(
  "mau\tdieu_kien",
  "M03\tsang", "M04\tsang", "M01\ttoi", "M02\ttoi",
  sep = "\n"
)
dem <- as.matrix(read.delim(text = dem_tsv, row.names = 1, check.names = FALSE))
mau <- read.delim(text = mau_tsv, stringsAsFactors = FALSE)
print(dem)
print(mau)
stopifnot(is.numeric(dem), all(dem >= 0), all(dem == floor(dem)))
stopifnot(identical(dim(dem), c(3L, 4L)), dem["GA", "M03"] == 30)

# Ghép một mẫu bằng tay, rồi ghép cả bảng
ghep_mau <- function(bang_dem, meta) {
  cot <- colnames(bang_dem)
  id <- meta$mau
  if (is.null(cot) || is.null(id) || anyNA(cot) || anyNA(id) ||
      any(!nzchar(trimws(cot))) || any(!nzchar(trimws(id)))) {
    stop("Thiếu mã mẫu.")
  }
  if (anyDuplicated(cot) > 0 || anyDuplicated(id) > 0) {
    stop("Mã mẫu trùng.")
  }
  if (!setequal(cot, id)) stop("Hai bảng có tập mã mẫu khác nhau.")
  vi_tri <- match(cot, id)
  ket_qua <- meta[vi_tri, , drop = FALSE]
  stopifnot(identical(ket_qua$mau, cot))
  ket_qua
}
mau_dung <- ghep_mau(dem, mau)
print(match(colnames(dem), mau$mau))
print(mau_dung[, c("mau", "dieu_kien")])

# Tính chênh lệch và tìm lỗi đảo dấu
chenh_ga <- function(bang_dem, meta_da_ghep) {
  nhom <- meta_da_ghep$dieu_kien
  stopifnot(!anyNA(nhom), setequal(nhom, c("sang", "toi")))
  mean(bang_dem["GA", nhom == "sang"]) - mean(bang_dem["GA", nhom == "toi"])
}
delta <- chenh_ga(dem, mau_dung)
# Cố ý ghép theo vị trí để tái hiện lỗi rồi đối chiếu.
sai_vi_tri <- chenh_ga(dem, mau)
print(c(dung_khoa = delta, sai_vi_tri = sai_vi_tri))
stopifnot(delta == 22, sai_vi_tri == -22)

y <- dem["GA", ]
x <- ifelse(mau_dung$dieu_kien == "toi", 1, 2)
plot(x, y, xaxt = "n", xlim = c(0.6, 2.4), ylim = c(0, 42),
     xlab = "Điều kiện", ylab = "Fragment được gán cho GA",
     pch = 19, col = ifelse(x == 1, "#8e542e", "#37694e"))
axis(1, at = 1:2, labels = c("Tối", "Sáng"))
text(x, y, labels = colnames(dem), pos = 4, cex = 0.8)
for (k in 1:2) {
  tb <- mean(y[x == k])
  segments(k - 0.13, tb, k + 0.13, tb, lwd = 2)
}

# Thử đảo hàng, bỏ hàng và lặp khóa
dao <- mau[rev(seq_len(nrow(mau))), , drop = FALSE]
stopifnot(chenh_ga(dem, ghep_mau(dem, dao)) == delta)
bao_loi <- function(meta) {
  tryCatch({
    ghep_mau(dem, meta)
    "Đã ghép"
  }, error = function(e) conditionMessage(e))
}
thieu <- bao_loi(mau[mau$mau != "M02", , drop = FALSE])
trung <- bao_loi(rbind(mau, mau[1, , drop = FALSE]))
print(c(thieu = thieu, trung = trung))
stopifnot(thieu == "Hai bảng có tập mã mẫu khác nhau.", trung == "Mã mẫu trùng.")

# Cơ bản
# Đổi sang gene GB. Tính trung bình của từng nhóm và hiệu sáng trừ tối. Trong ô trống cuối notebook, chọn hàng GB của ma trận và tính lại hai trung bình. Giữ ô mẫu GA để đối chiếu kết quả gốc.
# Dò mã thư viện để gắn M01, M02 vào tối và M03, M04 vào sáng. Với GB, trung bình tối bằng (42 + 38)/2 = 40 và trung bình sáng bằng (20 + 16)/2 = 18. Lấy sáng trừ tối được −22 fragment mỗi thư viện. Cùng bốn thư viện ấy, GA đi từ 10 lên 32, tức +22. Hai gene đổi theo hai chiều trong bộ số đếm mô phỏng.
local({
  # Ghép bằng mã thư viện trước khi dùng mặt nạ nhóm.
  nhom <- ghep_mau(dem, mau)$dieu_kien
  hai_gene <- dem[c("GA", "GB"), , drop = FALSE]
  toi <- rowMeans(hai_gene[, nhom == "toi", drop = FALSE])
  sang <- rowMeans(hai_gene[, nhom == "sang", drop = FALSE])
  ket_qua <- cbind(toi, sang, sang_tru_toi = sang - toi)
  print(ket_qua)
  stopifnot(all(ket_qua["GB", ] == c(40, 18, -22)), sang["GA"] - toi["GA"] == 22)

  # Mỗi đường nối hai trung bình của cùng một gene.
  matplot(1:2, t(cbind(toi, sang)), type = "b", lty = 1:2, pch = c(16, 15),
          col = c("#226456", "#964a28"), xaxt = "n", ylim = c(0, 45),
          xlab = "Điều kiện (hai thư viện mỗi nhóm)", ylab = "Fragment mỗi thư viện")
  axis(1, 1:2, c("Tối", "Sáng"))
  text(1:2, c(toi["GA"], sang["GA"]), c(toi["GA"], sang["GA"]), pos = 3)
  text(1:2, c(toi["GB"], sang["GB"]), c(toi["GB"], sang["GB"]), pos = 3)
  legend("bottom", c("GA", "GB"), lty = 1:2, pch = c(16, 15),
         col = c("#226456", "#964a28"), bty = "n", horiz = TRUE)
})

# Vận dụng
# Đổi thứ tự cột ma trận thành M04, M02, M01, M03 và giữ metadata ban đầu. Dự đoán chỉ số match, rồi tự chạy lại phép ghép và phép trừ.
# Dò M04, M02, M01, M03 trong cột mã của metadata ban đầu, ta được các hàng 2, 4, 3, 1. Sau khi ghép, GA ở sáng là 34 và 30, GA ở tối là 12 và 8. Tính (34 + 30)/2 − (12 + 8)/2 = +22 fragment mỗi thư viện. Đổi thứ tự cột bảo toàn kết quả khi nhãn đi theo đúng mã.
local({
  # Giữ nguyên bảng mẫu. Chỉ đổi thứ tự bốn cột của bảng đếm.
  moi <- dem[, c("M04", "M02", "M01", "M03"), drop = FALSE]
  chi_so <- match(colnames(moi), mau$mau)
  meta <- ghep_mau(moi, mau)
  print(data.frame(cot = colnames(moi), hang_metadata = chi_so,
                   nhom = meta$dieu_kien, GA = as.numeric(moi["GA", ])))
  hieu <- chenh_ga(moi, meta)
  print(c(sang_tru_toi = hieu))
  stopifnot(identical(chi_so, c(2L, 4L, 3L, 1L)), hieu == 22)
})

# Mở rộng
# Một bản sao của M03 ghi điều kiện tối, trong khi bản gốc ghi sáng. Nếu chỉ dùng match, chuyện gì xảy ra khi bạn đưa bản sao lên đầu bảng? Bạn cần dữ kiện gì để sửa?
# match lấy hàng M03 xuất hiện trước. Nếu chỉ có sai khác đó, M03 bị xếp lại vào tối. Sáng chỉ còn M04 với 34, tối có 8, 12, 30 nên trung bình 50/3. Hiệu thành 52/3, khoảng 17,33. ghep_mau chặn cả hai thứ tự. Để sửa, cần đối chiếu mã thư viện M03 với phiếu lấy mẫu hoặc bảng thiết kế gốc có thông tin điều kiện.
local({
  # Tạo bản ghi mâu thuẫn và thử cả hai thứ tự để thấy nhược điểm của match.
  ban_sao <- mau[mau$mau == "M03", , drop = FALSE]
  ban_sao$dieu_kien <- "toi"
  dau <- rbind(ban_sao, mau)
  cuoi <- rbind(mau, ban_sao)
  ghep_don_gian <- function(meta) {
    ket <- meta[match(colnames(dem), meta$mau), , drop = FALSE]
    chenh_ga(dem, ket)
  }
  hieu <- c(ban_sao_dau = ghep_don_gian(dau), ban_sao_cuoi = ghep_don_gian(cuoi))
  print(dau[dau$mau == "M03", , drop = FALSE])
  print(hieu)
  loi <- c(bao_loi(dau), bao_loi(cuoi))
  print(loi)
  stopifnot(abs(hieu[1] - 52/3) < 1e-10, hieu[2] == 22,
            all(loi == "Mã mẫu trùng."))
})

# Tự kiểm cuối bài
# Giữ nguyên bảng đếm ban đầu và ghép theo khóa. Nếu số fragment GA của M03 được hiệu chỉnh từ 30 xuống 24, chênh lệch trung bình GA theo chiều sáng trừ tối là bao nhiêu fragment mỗi thư viện?
# M03 thuộc sáng. Trung bình sáng mới là (24 + 34)/2 = 29, trung bình tối vẫn là (8 + 12)/2 = 10, nên chênh lệch còn +19. Sau thay đổi, tổng số đếm của M03 cũng giảm. Chênh lệch trên mô tả các số đếm quan sát; suy luận thay đổi biểu hiện cần xét độ sâu thư viện và biến thiên giữa mẫu.
local({
  # Sửa đúng một ô trên bản sao. In kèm tổng thư viện để đọc giới hạn.
  moi <- dem
  moi["GA", "M03"] <- 24
  meta <- ghep_mau(moi, mau)
  ga <- moi["GA", ]
  toi <- mean(ga[meta$dieu_kien == "toi"])
  sang <- mean(ga[meta$dieu_kien == "sang"])
  print(c(toi = toi, sang = sang, sang_tru_toi = sang - toi))
  print(c(tong_M03_truoc = sum(dem[, "M03"]), tong_M03_sau = sum(moi[, "M03"])))
  stopifnot(toi == 10, sang == 29, chenh_ga(moi, meta) == 19)
})
