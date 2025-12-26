$(document).ready(function () {
  $("#moon1").hover(function () {
    $(".canto").toggleClass("reveal-info");
    $("body").toggleClass("canto-bg");
    $("h1").toggleClass("fade");
    // $("canto").fadeToggle("reveal-info");
    // $("body").fadeToggle("canto-bg");
  });

  $("#noodle1").hover(function () {
    $(".mando").toggleClass("reveal-info");
    $("body").toggleClass("mando-bg");
    $("h1").toggleClass("fade");
  });

  $("#tofu1").hover(function () {
    $(".xiang").toggleClass("reveal-info");
    $("body").toggleClass("xiang-bg");
    $("h1").toggleClass("fade");
  });

  $("#desert1").hover(function () {
    $(".min").toggleClass("reveal-info");
    $("body").toggleClass("min-bg");
    $("h1").toggleClass("fade");
  });

  $("#dry1").hover(function () {
    $(".gan").toggleClass("reveal-info");
    $("body").toggleClass("gan-bg");
    $("h1").toggleClass("fade");
  });

  $("#chicken1").hover(function () {
    $(".wu").toggleClass("reveal-info");
    $("body").toggleClass("wu-bg");
    $("h1").toggleClass("fade");
  });

  $("#pork1").hover(function () {
    $(".hakka").toggleClass("reveal-info");
    $("body").toggleClass("hakka-bg");
    $("h1").toggleClass("fade");
  });

  $("#liang").click(function () {
    $(".abtpop").toggleClass("reveal-info");
  });
});
