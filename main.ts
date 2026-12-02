/**
 * Mảng lưu trạng thái các pixel đã vẽ (0 = tắt, 1 = bật)
 */
let x = 0
let y = 0
let anConTro = false
let doSang = 255
let canvas: number[][] = []

function taoLaiCanvas() {
    canvas = []
    for (let hang = 0; hang <= 4; hang++) {
        let dong: number[] = []
        for (let cot = 0; cot <= 4; cot++) {
            dong.push(0)
        }
        canvas.push(dong)
    }
}

function veManHinh() {
    basic.clearScreen()
    // Vẽ toàn bộ pixel đã bật trên canvas
    for (let hang2 = 0; hang2 <= 4; hang2++) {
        for (let cot2 = 0; cot2 <= 4; cot2++) {
            if (canvas[hang2][cot2] == 1) {
                led.plot(cot2, hang2)
            }
        }
    }

    // Nếu không ẩn con trỏ thì nhấp nháy nhẹ tại (x, y) để dễ nhận biết vị trí
    if (!(anConTro)) {
        if (canvas[y][x] == 1) {
            led.unplot(x, y)
            basic.pause(60)
            led.plot(x, y)
        } else {
            led.plot(x, y)
            basic.pause(60)
            led.unplot(x, y)
        }
    }
}

// Quét từng hàng (0..4), gửi từng hàng qua Radio và lặp lại 5 lần
function guiTungHang5Lan() {
    for (let lan = 0; lan < 5; lan++) {
        for (let hang = 0; hang <= 4; hang++) {
            let duLieuHang = ""
            for (let cot = 0; cot <= 4; cot++) {
                duLieuHang += "" + canvas[hang][cot]
            }
            // Định dạng: H<số hàng>:<5 ký tự 0/1>, ví dụ H0:10100
            radio.sendString("H" + hang + ":" + duLieuHang)
            basic.pause(40)
        }
        basic.pause(80)
    }
    basic.showIcon(IconNames.Yes)
    basic.pause(150)
}

// Nhận từng hàng ở micro:bit thứ 2 và cập nhật vào canvas
radio.onReceivedString(function (receivedString) {
    // Kiểm tra đúng định dạng H0:10100 (độ dài 8 ký tự)
    if (receivedString.length == 8 && receivedString.charAt(0) == "H" && receivedString.charAt(2) == ":") {
        let hangNhan = parseInt(receivedString.charAt(1))
        if (hangNhan >= 0 && hangNhan <= 4) {
            for (let cot = 0; cot <= 4; cot++) {
                let kyTu = receivedString.charAt(3 + cot)
                canvas[hangNhan][cot] = (kyTu == "1") ? 1 : 0
            }
        }
    }
})

// Ấn P0: bật/tắt ẩn con trỏ
input.onPinPressed(TouchPin.P0, function () {
    anConTro = !(anConTro)
})

// Ấn P1: giảm độ sáng màn hình
input.onPinPressed(TouchPin.P1, function () {
    doSang += 0 - 51
    if (doSang < 51) {
        doSang = 255
    }
    led.setBrightness(doSang)
})

// Ấn P2: xóa pixel tại địa chỉ (x, y)
input.onPinPressed(TouchPin.P2, function () {
    canvas[y][x] = 0
    led.unplot(x, y)
})

// Ấn A: tăng y
input.onButtonPressed(Button.A, function () {
    y = (y + 1) % 5
})

// Ấn B: tăng x
input.onButtonPressed(Button.B, function () {
    x = (x + 1) % 5
})

// Ấn A+B: bật sáng pixel tại địa chỉ (x, y)
input.onButtonPressed(Button.AB, function () {
    canvas[y][x] = 1
    led.plot(x, y)
})

// Lắc: quét từng hàng 0..4, gửi qua Radio và lặp lại 5 lần
input.onGesture(Gesture.Shake, function () {
    guiTungHang5Lan()
})

// Chạm logo: xóa tất cả để vẽ lại từ đầu (không dùng LongPressed để tránh chập)
input.onLogoEvent(TouchButtonEvent.Touched, function () {
    x = 0
    y = 0
    anConTro = false
    doSang = 255
    led.setBrightness(doSang)
    taoLaiCanvas()
    basic.clearScreen()
})

radio.setGroup(1)
doSang = 255
taoLaiCanvas()
led.setBrightness(doSang)

basic.forever(function () {
    veManHinh()
})