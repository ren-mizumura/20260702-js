$(function() {
    // #tab1以外を非表示する
    $("#contents div[id != 'tab1']").hide();

    $("a").click(function() {
        // 一度全てのコンテンツを非表示する
        $("#contents div").hide();

        // 選択されたコンテンツを再表示する
        $($(this).attr("href")).show();  // $("#tabX").show();

        // 現在のcurrentクラスを削除
        $(".current").removeClass("current");

        // 選択されたタブ(自分自身)にcurrentクラスを追加
        $(this).addClass("current");
    });
});