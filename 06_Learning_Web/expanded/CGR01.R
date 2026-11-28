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

# Tự luyện
# Đổi sang gene GB. Tính trung bình của từng nhóm và hiệu sáng trừ tối. Trong ô trống cuối notebook, chọn hàng GB của ma trận và tính lại hai trung bình. Giữ ô mẫu GA để đối chiếu kết quả gốc.
# Đổi thứ tự cột ma trận thành M04, M02, M01, M03 và giữ metadata ban đầu. Dự đoán chỉ số match, rồi tự chạy lại phép ghép và phép trừ.
# Một bản sao của M03 ghi điều kiện tối, trong khi bản gốc ghi sáng. Nếu chỉ dùng match, chuyện gì xảy ra khi bạn đưa bản sao lên đầu bảng? Bạn cần dữ kiện gì để sửa?
