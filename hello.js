function convertCurrency() {
    var amount =    Number(document.getElementById("amount").value);
    var from = (document.getElementById("from").value);
    var to =(document.getElementById("to").value);
    var rates = {
        USD: 1362.38,
        NGN:1,
        GH:114.61,
    };
    var result = (amount * rates[from]) / rates[to];

    document.getElementById("result").innerHTML = result.toFixed(2) + " " + to;
}
