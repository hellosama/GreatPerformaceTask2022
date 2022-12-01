function goToNextPage(nextPage)
{
    window.location.href = nextPage;
    location.replacePage(nextPage);
}

function displayInstructions()
{
    alert("Choose the best option to survive the Earthquake");
}


var links = new Array();
links[0] = "FirstPage.html";
links[1] = "Outside_2.0_RichterScale.html";
links[2] = "Outside_3.0_RichterScale.html";
links[3] = "Outside_4.0_RichterScale.html";
links[4] = "Outside_5.0_RichterScale.html";
links[5] = "Outside_6.0_RichterScale.html";
links[6] = "Outside_7.0_RichterScale.html";
links[7] = "Outside_8.0_RichterScale.html";
links[8] = "Outside_9.0_RichterScale.html";

function openLink()
{
    var i = Math.floor(Math.random() * links.length);
    location.replace(links[i]);
    return false;
}
