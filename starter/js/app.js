var gia = [35000, 55000, 65000];
var sl = [0, 0, 0];

function dinhDangTien(so) {
    var chuoi = "" + so;
    var kq = "";
    var dem = 0;
    for (var i = chuoi.length - 1; i >= 0; i--) {
        kq = chuoi.charAt(i) + kq;
        dem = dem + 1;
        if (dem == 3 && i > 0) {
            kq = "." + kq;
            dem = 0;
        }
    }
    return kq + " đ";
}

function capNhat() {
    var tien0 = gia[0] * sl[0];
    var tien1 = gia[1] * sl[1];
    var tien2 = gia[2] * sl[2];
    var tong = tien0 + tien1 + tien2;

    document.getElementById("sl0").innerHTML = sl[0];
    document.getElementById("sl1").innerHTML = sl[1];
    document.getElementById("sl2").innerHTML = sl[2];

    document.getElementById("tien0").innerHTML = dinhDangTien(tien0);
    document.getElementById("tien1").innerHTML = dinhDangTien(tien1);
    document.getElementById("tien2").innerHTML = dinhDangTien(tien2);

    if (sl[0] == 0) {
        document.getElementById("dong0").style.display = "none";
    } else {
        document.getElementById("dong0").style.display = "";
    }
    if (sl[1] == 0) {
        document.getElementById("dong1").style.display = "none";
    } else {
        document.getElementById("dong1").style.display = "";
    }
    if (sl[2] == 0) {
        document.getElementById("dong2").style.display = "none";
    } else {
        document.getElementById("dong2").style.display = "";
    }

    document.getElementById("tong").innerHTML = dinhDangTien(tong);
    document.getElementById("soluong").innerHTML = sl[0] + sl[1] + sl[2];
}

function them(i) {
    sl[i] = sl[i] + 1;
    capNhat();
}

function cong(i) {
    sl[i] = sl[i] + 1;
    capNhat();
}

function tru(i) {
    if (sl[i] > 1) {
        sl[i] = sl[i] - 1;
        capNhat();
    }
}

function xoa(i) {
    sl[i] = 0;
    capNhat();
}

function xoaHet() {
    sl[0] = 0;
    sl[1] = 0;
    sl[2] = 0;
    capNhat();
}

function datHang() {
    var ten = document.getElementById("ten").value;
    var email = document.getElementById("email").value;
    var sdt = document.getElementById("sdt").value;

    var kiemTraSo = true;
    for (var i = 0; i < sdt.length; i++) {
        if (sdt.charAt(i) < "0" || sdt.charAt(i) > "9") {
            kiemTraSo = false;
        }
    }

    if (ten.trim() == "") {
        alert("Vui lòng nhập họ tên");
    } else if (email.indexOf("@") <= 0 || email.indexOf(".", email.indexOf("@")) <= email.indexOf("@") + 1 || email.charAt(email.length - 1) == ".") {
        alert("Email không hợp lệ");
    } else if (sdt.length != 10 || kiemTraSo == false) {
        alert("Số điện thoại phải có 10 chữ số");
    } else if (sl[0] + sl[1] + sl[2] == 0) {
        alert("Giỏ hàng đang trống");
    } else {
        alert("Đặt hàng thành công!");
    }
}

capNhat();