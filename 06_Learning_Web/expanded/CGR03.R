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

# Cơ bản
# Đổi ô S4 của G1 từ 15 TPM thành 7 TPM trong bản sao bảng. Giá trị log₂(TPM+1) ở ô đó và trung bình log của G1 mới bằng bao nhiêu?
# Cộng 1 vào 7 TPM ở S4 rồi lấy log₂, được log₂(8) = 3. Ba ô khác giữ nguyên nên hàng G1 sau biến đổi là 2, 2, 4, 3. Trung bình trên thang log là (2 + 2 + 4 + 3)/4 = 2,75. Ô lời giải dùng một bản sao của ma trận nên bạn có thể chạy ngay câu tiếp theo.
local({
  # Chỉ sửa TPM tại G1/S4 trên bản sao. Biến đổi log riêng từng mẫu.
  moi <- tpm
  moi["G1", "S4"] <- 7
  g1 <- log2(moi["G1", ] + 1)
  print(rbind(TPM = moi["G1", ], log2_TPM_cong_1 = g1))
  print(c(trung_binh_log = mean(g1)))
  stopifnot(g1["S4"] == 3, mean(g1) == 2.75, tpm["G1", "S4"] == 15)
})

# Trung cấp
# Thêm S5 có mức log của G1 bằng 3 vào hàng gốc 2, 2, 4, 4. Ô S1 có còn cùng điểm z không? Viết hai đại lượng đổi và một đại lượng giữ nguyên.
# Giữ S1 ở mức log 2, thêm S5 đúng tại trung bình 3. Trung bình vẫn là 3, tổng bình phương độ lệch vẫn là 4. Mẫu số của phương sai tăng từ 3 lên 4, nên SD mẫu giảm từ √(4/3) ≈ 1,155 xuống 1. Cùng độ lệch −1, z của S1 chuyển từ −1/1,155 ≈ −0,866 sang −1/1 = −1. Khi tập mẫu thay đổi, màu biểu diễn điểm z của mẫu cũ cũng có thể đổi.
local({
  goc <- bieu_hien["G1", ]
  them <- c(goc, S5 = 3)
  # Dùng SD mẫu qua các cột của riêng G1, với mẫu số n - 1.
  thong_ke <- function(x) {
    tb <- mean(x)
    c(n = length(x), muc_log_S1 = unname(x["S1"]), trung_binh = tb,
      tong_binh_phuong = sum((x - tb)^2), SD = sd(x),
      z_S1 = unname((x["S1"] - tb)/sd(x)))
  }
  ket <- rbind(bon_mau = thong_ke(goc), nam_mau = thong_ke(them))
  print(round(ket, 3))
  stopifnot(all(ket[, "trung_binh"] == 3), all(ket[, "muc_log_S1"] == 2),
            all(ket[, "tong_binh_phuong"] == 4),
            abs(ket[1, "z_S1"] + sqrt(3)/2) < 1e-10, ket[2, "z_S1"] == -1)

  # Trục chỉ biểu diễn điểm z. Ghi riêng mức log để giữ đúng đơn vị.
  vi_tri <- barplot(ket[, "z_S1"], names.arg = c("4 mẫu", "5 mẫu"), ylim = c(-1.3, 0),
                    ylab = "Điểm z của S1", col = c("#42746b", "#ac6b40"))
  text(vi_tri, ket[, "z_S1"] - 0.08, round(ket[, "z_S1"], 3))
  abline(h = 0)
})

# Nâng cao
# Giữ ma trận biểu hiện và thay phiếu mẫu để S1,S2 đều ở lô X, S3,S4 đều ở lô Y. Lập bảng điều kiện × lô, nêu hai cách giải thích dải màu G1 rồi đề xuất cách thu mẫu cho đợt tiếp theo.
# Trong thiết kế giả định, A/X=2, B/Y=2, A/Y=B/X=0. Mức cao ở B cũng là mức cao ở Y, nên cả hiệu điều kiện và hiệu lô đều phù hợp với dải màu. Ở đợt tiếp theo, phân bổ mẫu độc lập của cả A và B vào từng lô và cân bằng số lặp. Để đi tiếp, ghi được ID, điều kiện, lô cùng mỗi cột và một giới hạn của hình.
local({
  # Gán lô giả định bằng mã mẫu, kiểm đúng thứ tự cột và lập bảng chéo.
  phieu <- mau
  phieu$lo <- ifelse(phieu$id %in% c("S1", "S2"), "X", "Y")
  stopifnot(identical(phieu$id, colnames(bieu_hien)))
  print(data.frame(mau = phieu$id, nhom = phieu$dieu_kien, lo = phieu$lo,
                   muc_log_G1 = as.numeric(bieu_hien["G1", ])))
  bang <- with(phieu, table(dieu_kien, lo))
  print(bang)
  stopifnot(bang["A", "X"] == 2, bang["B", "Y"] == 2,
            bang["A", "Y"] == 0, bang["B", "X"] == 0)
  # Một thiết kế cho đợt sau với bốn mẫu độc lập, hai điều kiện trong mỗi lô.
  sau <- data.frame(mau = paste0("Moi", 1:4), dieu_kien = rep(c("A", "B"), 2),
                    lo = rep(c("X", "Y"), each = 2))
  phan_bo <- with(sau, table(dieu_kien, lo))
  print(phan_bo)
  stopifnot(all(phan_bo == 1))
})

# Tự kiểm cuối bài
# Một gene mới có bốn mức log là 2, 2, 2, 6. Tính z của mẫu cuối, dùng SD mẫu.
# Trung bình bằng 3, tổng bình phương độ lệch là 12, SD=√(12/3)=2. Ô cuối có z=(6−3)/2=1,5. Khi diễn giải, hãy nêu rõ đây là 1,5 SD so với trung bình của riêng gene này qua bốn mẫu.
local({
  muc_log <- c(S1 = 2, S2 = 2, S3 = 2, S4 = 6)
  tb <- mean(muc_log)
  do_lech <- muc_log - tb
  tong <- sum(do_lech^2)
  # SD mẫu chia cho n - 1. z diễn tả số SD so với trung bình của gene.
  sd_mau <- sqrt(tong / (length(muc_log) - 1))
  z_cuoi <- unname(do_lech["S4"] / sd_mau)
  print(c(trung_binh = tb, tong_binh_phuong = tong, SD_mau = sd_mau, z_S4 = z_cuoi))
  stopifnot(tb == 3, tong == 12, sd_mau == sd(muc_log), z_cuoi == 1.5)
})
