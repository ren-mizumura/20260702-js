$(function() {
    // サムネイルをクリック
    $("a").click(function() {
        // 拡大画像のsrc属性に、選択したa要素のhref属性を入れる
        $("figure img").attr("src", $(this).attr("href"));

        // a要素のデフォルトの動作をキャンセル(元のファイルを開くのをキャンセルする)
        return false;
    });
});