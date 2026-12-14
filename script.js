const quotes = [
    {
        quote: "Jangan menyerah sebelum berhasil.",
        author: "Anonymous"
    },
    {
        quote: "Kesuksesan dimulai dari usaha.",
        author: "Andrie Wongso"
    },
    {
        quote: "Belajar adalah investasi masa depan.",
        author: "Anonymous"
    },
    {
        quote: "Kegagalan adalah awal dari keberhasilan.",
        author: "Anonymous"
    },
    {
        quote: "Terus mencoba dan jangan takut gagal.",
        author: "Anonymous"
    }
];

function newQuote() {
    const randomIndex = Math.floor(
        Math.random() * quotes.length
    );

    document.getElementById("quote").textContent =
        '"' + quotes[randomIndex].quote + '"';

    document.getElementById("author").textContent =
        "- " + quotes[randomIndex].author;
}