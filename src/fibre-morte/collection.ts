document.querySelectorAll<HTMLElement>(".frame").forEach((frame) => {
  const group = frame.querySelector<HTMLElement>(".views");
  if (!group) return;
  const buttons = group.querySelectorAll<HTMLButtonElement>("button");
  const image = frame.querySelector("img");
  const caption = image?.alt.split(", front and back")[0];
  const setView = (n: number) => {
    frame.classList.toggle("reverse", n === 1);
    buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(i === n)));
    if (image) image.alt = caption + (n === 1 ? ", back view" : ", front view");
  };
  buttons.forEach((button, i) =>
    button.addEventListener("click", () => setView(i)),
  );
  setView(0);
  group.hidden = false;
});
