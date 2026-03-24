function atm() {
    var pin = 1234;
    var availableBalance = 1500;

    var takePin = prompt("Enter Your Pin");
    var amount = prompt("Enter Amount");

    if (takePin.length > 4 || takePin.length < 4) {
        alert("Invalid Pin");
        return;
    }

    var convertPin = Number(takePin);

    if (pin !== convertPin) {
        alert("Invalid Pin");
        return;
    }

    var convertAmount = Number(amount);

    if (availableBalance < convertAmount) {
        alert("Insufficient Balance");
        return;
    }

    alert("Cash Withdraw Successfully");
}
atm();