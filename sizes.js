// sizes logic 
$(document).ready(function () {
  $(".sizes .w").click(function () {
    $(".sizes .w").removeClass("jquery")
    $(this).addClass("jquery")
  });
})

function toggleDescription() {
  let description = document.querySelector('.more-description');
  description.classList.toggle('show');
}