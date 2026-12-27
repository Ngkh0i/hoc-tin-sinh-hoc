# Mở đầu · Hồ sơ mở đầu
C <- c(C1=1887.7, C2=8.1, C3=1799.6)
P <- c(P1=800.2, P2=785.3, P3=800.4)
sau <- c(C1=1887.7, C2=1298.1, C3=1799.6)
kiem <- function(x,y) {
  k <- t.test(x, y, paired=FALSE, var.equal=FALSE)
  round(c(chenh=mean(x)-mean(y), p=k$p.value,
          duoi=k$conf.int[1], tren=k$conf.int[2]),7)
}
print(rbind(day_du=kiem(C,P), bo_C2=kiem(C[-2],P)))

# 24.1 · Sáu số đo
C <- c(C1=1887.7, C2=8.1, C3=1799.6)
P <- c(P1=800.2, P2=785.3, P3=800.4)
sau <- c(C1=1887.7, C2=1298.1, C3=1799.6)
kiem <- function(x,y) {
  k <- t.test(x, y, paired=FALSE, var.equal=FALSE)
  round(c(chenh=mean(x)-mean(y), p=k$p.value,
          duoi=k$conf.int[1], tren=k$conf.int[2]),7)
}
bang <- rbind(TP53=c(C,P),
              SEZ6L=c(9.9,8.9,7.7,400.1,389.3,403.9),
              MICALL1=c(236.4,8.4,220.9,127.8,156.3,140.2))
print(bang)
print(bang[,"C2"])

# 24.2 · Trong và giữa nhóm
C <- c(C1=1887.7, C2=8.1, C3=1799.6)
P <- c(P1=800.2, P2=785.3, P3=800.4)
sau <- c(C1=1887.7, C2=1298.1, C3=1799.6)
kiem <- function(x,y) {
  k <- t.test(x, y, paired=FALSE, var.equal=FALSE)
  round(c(chenh=mean(x)-mean(y), p=k$p.value,
          duoi=k$conf.int[1], tren=k$conf.int[2]),7)
}
# Minh họa nếu các đơn vị là độc lập
thong_ke <- function(v) c(n=length(v), tb=mean(v), sd=sd(v))
print(round(rbind(C=thong_ke(C), P=thong_ke(P)),3))
print(sqrt(var(C)/length(C)+var(P)/length(P)))

# 24.3 · Chuẩn hóa
tho <- c(1,2,10)
he_so <- c(1,2,2)
print(tho/he_so)
stopifnot(all((tho/he_so)*he_so == tho))

# 24.4 · Cỡ hiệu ứng
C <- c(C1=1887.7, C2=8.1, C3=1799.6)
P <- c(P1=800.2, P2=785.3, P3=800.4)
sau <- c(C1=1887.7, C2=1298.1, C3=1799.6)
kiem <- function(x,y) {
  k <- t.test(x, y, paired=FALSE, var.equal=FALSE)
  round(c(chenh=mean(x)-mean(y), p=k$p.value,
          duoi=k$conf.int[1], tren=k$conf.int[2]),7)
}
print(c(tbC=mean(C),tbP=mean(P),
        C_tru_P=mean(C)-mean(P),
        P_tru_C=mean(P)-mean(C)))

# 24.5 · Đọc p-value
C <- c(C1=1887.7, C2=8.1, C3=1799.6)
P <- c(P1=800.2, P2=785.3, P3=800.4)
sau <- c(C1=1887.7, C2=1298.1, C3=1799.6)
kiem <- function(x,y) {
  k <- t.test(x, y, paired=FALSE, var.equal=FALSE)
  round(c(chenh=mean(x)-mean(y), p=k$p.value,
          duoi=k$conf.int[1], tren=k$conf.int[2]),7)
}
k <- t.test(C, P, alternative="two.sided",
            paired=FALSE, var.equal=FALSE)
print(k)
print(2 * pt(-abs(unname(k$statistic)), df=k$parameter))

# 24.6 · Đổi phép kiểm
C <- c(C1=1887.7, C2=8.1, C3=1799.6)
P <- c(P1=800.2, P2=785.3, P3=800.4)
sau <- c(C1=1887.7, C2=1298.1, C3=1799.6)
kiem <- function(x,y) {
  k <- t.test(x, y, paired=FALSE, var.equal=FALSE)
  round(c(chenh=mean(x)-mean(y), p=k$p.value,
          duoi=k$conf.int[1], tren=k$conf.int[2]),7)
}
print(wilcox.test(C,P,paired=FALSE,exact=TRUE))
r <- rank(c(C,P))[1:3]
print(r)
print(sum(r)-sum(1:3))

# 24.7 · Lực kiểm định
# Mô hình z bổ sung, hai nhóm bằng cỡ, sigma đã biết
luc <- function(n,d,alpha=0.05) {
  z <- qnorm(1-alpha/2)
  h <- d*sqrt(n/2)
  pnorm(-z-h)+pnorm(z-h,lower.tail=FALSE)
}
print(round(luc(c(3,12,32,64),0.5),4))

# 24.8 · Ngưỡng quyết định
C <- c(C1=1887.7, C2=8.1, C3=1799.6)
P <- c(P1=800.2, P2=785.3, P3=800.4)
sau <- c(C1=1887.7, C2=1298.1, C3=1799.6)
kiem <- function(x,y) {
  k <- t.test(x, y, paired=FALSE, var.equal=FALSE)
  round(c(chenh=mean(x)-mean(y), p=k$p.value,
          duoi=k$conf.int[1], tren=k$conf.int[2]),7)
}
# Ngưỡng chọn trước, quy ước nghiêm ngặt p < alpha
p <- t.test(sau,P)$p.value
print(p)
print(p < c(0.05,0.01))

# 24.9 · Hai cơ hội
C <- c(C1=1887.7, C2=8.1, C3=1799.6)
P <- c(P1=800.2, P2=785.3, P3=800.4)
sau <- c(C1=1887.7, C2=1298.1, C3=1799.6)
kiem <- function(x,y) {
  k <- t.test(x, y, paired=FALSE, var.equal=FALSE)
  round(c(chenh=mean(x)-mean(y), p=k$p.value,
          duoi=k$conf.int[1], tren=k$conf.int[2]),7)
}
p <- t.test(sau,P)$p.value
print(p.adjust(p, method="holm", n=2))
print(p.adjust(c(t.test(C,P)$p.value,p),method="holm"))
print(p.adjust(p, method="bonferroni",n=10000))

# 24.10 · Từ 1 tới 10.000
p <- c(.1,.2,.3,.4,.5)
print(cbind(p,Holm=p.adjust(p),Bonf=p.adjust(p,"bonferroni"),
            BH=p.adjust(p,"BH")))

# 24.11 · Tỉ lệ phát hiện sai
C <- c(C1=1887.7, C2=8.1, C3=1799.6)
P <- c(P1=800.2, P2=785.3, P3=800.4)
sau <- c(C1=1887.7, C2=1298.1, C3=1799.6)
kiem <- function(x,y) {
  k <- t.test(x, y, paired=FALSE, var.equal=FALSE)
  round(c(chenh=mean(x)-mean(y), p=k$p.value,
          duoi=k$conf.int[1], tren=k$conf.int[2]),7)
}
# Ví dụ mới, năm mã có thứ tự nhập tùy ý
p <- c(A=.2,B=.035,C=.004,D=.7,E=.017)
i <- order(p)
print(cbind(p=p[i], bac=seq_along(p)*.05/length(p),
            BH=p.adjust(p,"BH")[i]))
print(names(p)[p.adjust(p,"BH") < .05])

# 24.12 · Khoảng tin cậy
C <- c(C1=1887.7, C2=8.1, C3=1799.6)
P <- c(P1=800.2, P2=785.3, P3=800.4)
sau <- c(C1=1887.7, C2=1298.1, C3=1799.6)
kiem <- function(x,y) {
  k <- t.test(x, y, paired=FALSE, var.equal=FALSE)
  round(c(chenh=mean(x)-mean(y), p=k$p.value,
          duoi=k$conf.int[1], tren=k$conf.int[2]),7)
}
print(t.test(C,P)$conf.int)
print(t.test(C[-2],P)$conf.int)
# Minh họa độc lập về tần suất phủ, sigma=1 đã biết
set.seed(24)
tb <- rnorm(10000, mean=0, sd=1/sqrt(9))
print(mean(abs(tb)<=qnorm(.975)/sqrt(9)))

# 24.13 · So lại hai bảng
C <- c(C1=1887.7, C2=8.1, C3=1799.6)
P <- c(P1=800.2, P2=785.3, P3=800.4)
sau <- c(C1=1887.7, C2=1298.1, C3=1799.6)
kiem <- function(x,y) {
  k <- t.test(x, y, paired=FALSE, var.equal=FALSE)
  round(c(chenh=mean(x)-mean(y), p=k$p.value,
          duoi=k$conf.int[1], tren=k$conf.int[2]),7)
}
P252 <- P
P252["P2"] <- 501.3
print(rbind(tr244=kiem(C,P), tr252=kiem(C,P252)))
print(names(P)[P != P252])

# 24.14 · Độ bền
C <- c(C1=1887.7, C2=8.1, C3=1799.6)
P <- c(P1=800.2, P2=785.3, P3=800.4)
sau <- c(C1=1887.7, C2=1298.1, C3=1799.6)
kiem <- function(x,y) {
  k <- t.test(x, y, paired=FALSE, var.equal=FALSE)
  round(c(chenh=mean(x)-mean(y), p=k$p.value,
          duoi=k$conf.int[1], tren=k$conf.int[2]),7)
}
# Thay đổi từng số để khảo sát độ nhạy
print(round(sapply(c(8.1,408.1,1298.1,1800),function(z){
  x <- replace(C,2,z)
  c(trung_binh=mean(x),trung_vi=median(x))
}),2))

# 24.15 · Giữ hay loại C2
C <- c(C1=1887.7, C2=8.1, C3=1799.6)
P <- c(P1=800.2, P2=785.3, P3=800.4)
sau <- c(C1=1887.7, C2=1298.1, C3=1799.6)
kiem <- function(x,y) {
  k <- t.test(x, y, paired=FALSE, var.equal=FALSE)
  round(c(chenh=mean(x)-mean(y), p=k$p.value,
          duoi=k$conf.int[1], tren=k$conf.int[2]),7)
}
# Đánh giá độ nhạy, không chọn kết quả để bỏ mẫu
goc <- kiem(C,P)
print(rbind(day_du=goc, bo_C1=kiem(C[-1],P),
            bo_C2=kiem(C[-2],P),bo_C3=kiem(C[-3],P)))

# 24.16 · Nhiều lần thử
# Giả sử mọi H0 đều đúng, các phép thử độc lập và p đều
m <- c(1,2,10,20,100)
print(data.frame(m=m,it_nhat_mot=1-(1-.05)^m))

# 24.17 · Kể đúng trình tự
C <- c(C1=1887.7, C2=8.1, C3=1799.6)
P <- c(P1=800.2, P2=785.3, P3=800.4)
sau <- c(C1=1887.7, C2=1298.1, C3=1799.6)
kiem <- function(x,y) {
  k <- t.test(x, y, paired=FALSE, var.equal=FALSE)
  round(c(chenh=mean(x)-mean(y), p=k$p.value,
          duoi=k$conf.int[1], tren=k$conf.int[2]),7)
}
# Nhật ký minh họa. Dòng cuối vẫn chưa có kết quả.
print(data.frame(buoc=c("ban dau","tham do","xac nhan moi"),
  p=c(t.test(C,P)$p.value,t.test(C[-2],P)$p.value,NA_real_)))

# 24.18 · Năm dấu cộng
d <- c(.5,.3,1.1,.7,.4)
print(binom.test(sum(d>0),length(d),p=.5,
                 alternative="greater")$p.value)
print(binom.test(sum(d>0),length(d),p=.5,
                 alternative="two.sided")$p.value)

# 24.19 · Một đích hay cả bảng
m <- c(1,10,10000)
print(data.frame(m=m,nguong=.05/m,
                 ky_vong_sai=.05*m))

# 24.20 · Trả lời đồng nghiệp
C <- c(C1=1887.7, C2=8.1, C3=1799.6)
P <- c(P1=800.2, P2=785.3, P3=800.4)
sau <- c(C1=1887.7, C2=1298.1, C3=1799.6)
kiem <- function(x,y) {
  k <- t.test(x, y, paired=FALSE, var.equal=FALSE)
  round(c(chenh=mean(x)-mean(y), p=k$p.value,
          duoi=k$conf.int[1], tren=k$conf.int[2]),7)
}
# Bản ghi thông tin cần có trong một báo cáo
print(list(don_vi="chua xac nhan doc lap",
           hieu="C - P", day_du=kiem(C,P),
           nhay_cam=kiem(C[-2],P),
           can_kiem=c("C2","P2","pham vi so sanh")))
