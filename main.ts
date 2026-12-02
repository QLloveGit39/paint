/**
 * Mảng lưu trạng thái các pixel đã vẽ (0 = tắt, 1 = bật)
 */
// Ấn P0: bật/tắt ẩn con trỏ (chạm lần 1 ẩn con trỏ, chạm lần 2 hiện lại)
input.onPinPressed(TouchPin.P0, function () {
    anConTro = !(anConTro)
})
function taoLaiCanvas () {
    canvas = []
    for (let index = 0; index < 5; index++) {
        let dong: number[] = []
        for (let index = 0; index < 5; index++) {
            dong.push(0)
        }
        canvas.push(dong)
    }
}
// Ấn A: tăng y
input.onButtonPressed(Button.A, function () {
    y = (y + 1) % 5
})
// Ấn P2: xóa pixel tại địa chỉ (x, y)
input.onPinPressed(TouchPin.P2, function () {
    canvas[y][x] = 0
    led.unplot(x, y)
})
// Ấn A+B: bật sáng pixel tại địa chỉ (x, y)
input.onButtonPressed(Button.AB, function () {
    canvas[y][x] = 1
    led.plot(x, y)
})
// Ấn B: tăng x
input.onButtonPressed(Button.B, function () {
    x = (x + 1) % 5
})
// Ấn P1: giảm độ sáng màn hình (mỗi lần chạm giảm 50, xuống dưới 55 thì quay về 255)
input.onPinPressed(TouchPin.P1, function () {
    doSang += 0 - 51
    if (doSang < 51) {
        doSang = 255
    }
    led.setBrightness(doSang)
})
function veManHinh () {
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
// Ấn logo: vẽ lại từ đầu và khôi phục độ sáng mặc định
input.onLogoEvent(TouchButtonEvent.Touched, function () {
    x = 0
    y = 0
    anConTro = false
    doSang = 255
    led.setBrightness(doSang)
    taoLaiCanvas()
    basic.clearScreen()
})
let x = 0
let y = 0
let canvas: number[][] = []
let anConTro = false
let doSang = 0
doSang = 255
taoLaiCanvas()
led.setBrightness(doSang)
basic.forever(function () {
    veManHinh()
})
