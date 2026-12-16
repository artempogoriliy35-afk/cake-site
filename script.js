// Форма замовлення: збирає текст і відкриває Telegram з ним
// Username Олени поставимо при здачі сайту
const telegramUsername = "olena_cakes_demo";

const form = document.querySelector(".order-form");
const dateInput = document.querySelector("#date");

// Не дати вибрати дату в минулому: мінімум - через 3 дні
const day = new Date();
day.setDate(day.getDate() + 3);
dateInput.min = day.toISOString().slice(0, 10);

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const product = document.querySelector("#product").value;
  const amount = document.querySelector("#amount").value.trim();
  const date = dateInput.value;
  const filling = document.querySelector("#filling").value;
  const comment = document.querySelector("#comment").value.trim();

  // 2026-12-20 -> 20.12.2026
  const parts = date.split("-");
  const niceDate = parts[2] + "." + parts[1] + "." + parts[0];

  let text = "Хочу замовити: " + product + ".";
  if (amount !== "") {
    text = text + " Вага/кількість: " + amount + ".";
  }
  text = text + " Дата: " + niceDate + ".";
  if (filling !== "") {
    text = text + " Начинка: " + filling + ".";
  }
  if (comment !== "") {
    text = text + " Коментар: " + comment;
  }

  const url =
    "https://t.me/" + telegramUsername + "?text=" + encodeURIComponent(text);
  window.open(url, "_blank");
});
