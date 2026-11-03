
async function shareSite() {
    const shareData = {
        title: "FitLife",
        text: "Pogledaj FitLife - fitness trening i zdrava ishrana!",
        url: window.location.href
    };

    if (navigator.share) {
        try {
            await navigator.share(shareData);
        } catch (error) {
            console.log("Deljenje nije završeno.");
        }
    } else if (navigator.clipboard) {
        try {
            await navigator.clipboard.writeText(shareData.url);
            alert("Link sajta je kopiran!");
        } catch (error) {
            alert("Kopiranje nije uspelo.");
        }
    } else {
        alert("Deljenje nije podržano u ovom pregledaču.");
    }
}
