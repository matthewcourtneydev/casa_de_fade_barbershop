export const openBooksy = () => {
    const widgetButton = document.querySelector(".booksy-widget-button");
  
    if (widgetButton) {
      widgetButton.click();
      return;
    }
  
    window.open(
      "https://booksy.com/en-us/175045_chriss-the-barber_barber-shop_35253_rock-hill",
      "_blank",
      "noopener,noreferrer"
    );
  };