$(function() {
    // 背景とアラートボックスを非表示
    $("#bg").hide();

    // 「Click Me!」ボタンをクリック
    $("#click").click(function() {
        $("#bg").fadeIn(300);
    });

    // 「OK」ボタンをクリック
    $("#ok").click(function() {
        $("#bg").fadeOut(300);
    });
});