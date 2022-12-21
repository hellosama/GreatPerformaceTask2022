var points = parseInt(localStorage.getItem('myValue'));

if(isNaN(points)){
    localStorage.setItem("myValue", 4.0);
}

var stage = parseInt(localStorage.getItem('stage'));

if(isNaN(stage)){
    localStorage.setItem("stage", 0);
}

console.log(" Point: " + points);

console.log(" stage: "+ stage);

//FirstPage.html note: must reset and stop once it returns to FirstPage.html
function displayInstructions()
{
    alert("You have four lives. Choose the best option to survive the Earthquake and avoid losing your life.");
}


points = parseInt(localStorage.getItem('myValue'));
console.log(points);

//color css
function showpoints()
{
    ID = parseInt(localStorage.getItem("myanswer"));
    console.log("ID "+ ID);
    if(ID == 0)
    {
        document.getElementById("point").setAttribute("class", "win-loss");
    }
    else if(ID > 0)
    {
        document.getElementById("point").setAttribute("class", "win");
    }
    else
    {
          document.getElementById("point").setAttribute("class", "loss");
    }
    document.getElementById("point").innerHTML = "Points = " + points;
    localStorage.setItem("myanswer", '');
    
}

//adds to value
function addToValue(number)
{
    var points_local= parseInt(localStorage.getItem('myValue'));
    console.log(" current point"+ points_local);
    points_local = parseInt(points_local) + parseInt(number);
    localStorage.setItem("myValue", points_local);
    console.log(" New point"+ points_local);
    return points_local;
}

//reset 
function resetpoints() 
{
    console.log("We are here");
    let points = 4;
    localStorage.setItem('myValue', points);
    
    
    var stage = parseInt(localStorage.getItem('stage'));
    localStorage.setItem('stage', 0);
    
    goToNextPage('AutomaticLoss.html');
   // showpoints();
}

//default reset 
function reset_default()
{
    let points = 4; 
    localStorage.setItem('myValue', points);
}

//go to the next page
function goToNextPage(nextPage)
{
    window.location.href = nextPage;
}

//submit answer
function submit_answer(e){
    ID = e.value;
    localStorage.setItem("myanswer", ID);
}

//click on next button
function submit_answer_next(){
   
    //for the next button
    document.getElementById("next").setAttribute("class", "hide");
    
    ID = localStorage.getItem("myanswer");
    
    if(isNaN(ID)){
    alert("select answer");
    }
    
    //call back to paragraph id in every page; 
    document.getElementById("a1").innerHTML = ''; 
    document.getElementById("a1").setAttribute("class","show");
    points =  addToValue(ID);
    document.getElementById("a1").innerHTML = ID+ " point";; 
    
    setTimeout(function(){
        points = parseInt(localStorage.getItem('myValue'));
        if(points <= 0)
            {
                console.log(" my value : "+ points);
                resetpoints();
            } 
        else
            {
                goToNextPage('Points.html');
            }
    }, 2000);
   

}

//call reset 
function todo_reset()
{
    resetpoints();
}

//scramble order
var links = new Array();
links[0] = "Outside_2.0_RichterScale.html";
links[1] = "Outside_3.0_RichterScale.html";
links[2] = "Outside_4.0_RichterScale.html";
links[3] = "Outside_5.0_RichterScale.html";
links[4] = "Outside_6.0_RichterScale.html";
links[5] = "Outside_7.0_RichterScale.html";
links[6] = "Outside_8.0_RichterScale.html";
links[7] = "Outside_9.0_RichterScale.html";
links[8] = "Congrats.html";

//cannot open congratulations link until you pass the stage 3 times
function openLink()
{
    var i = Math.floor(Math.random() * links.length);
    var stage = parseInt(localStorage.getItem('stage'));
    localStorage.setItem('stage', stage + 1);
    var stage = parseInt(localStorage.getItem('stage'));
    //alert('stage   '+ stage + '   link '+ i + ' file '+ links[i]);

    if(stage >= 10 )
   {
       
        location.replace(links[8]);
       
    }
    else if(stage >= 3 && i==8 )
    {
       
        location.replace(links[i]);
       
    }
    else if(stage < 3 && i==8)
    {
        var i = Math.floor(Math.random() * links.length);
        i = (i ==8)?0:i;
        location.replace(links[i]);
        
    }
    else
    {
        location.replace(links[i]);
    }
   
    localStorage.setItem('myValue', points);
   
    return false;
}

//timer
var sec = 45;
var time = setInterval(myTimer, 1000);

//used stackoverflow website for this
function myTimer()
{
    document.getElementById('timer').innerHTML = sec + "seconds left";
    sec--;
    if(sec == -1)
    {
        clearInterval(time);
        alert("Time's up! You lost!");
         goToNextPage('AutomaticLoss.html');
    }
}

//quotes
var quotes=new Array();
quotes[0]="<q>Fun Fact: The “Ring of Fire” is the zone of earthquakes surrounding the Pacific Ocean</q>";
quotes[1]="<q>Fun Fact: They are terrifying!</q>";
quotes[2]="<q>Fun Fact: There are 500 detectable earthquakes per year</q>";
quotes[3]="<q>Fun Fact: The biggest one that occurred in the US was at a 9.2</q>";
quotes[4]="<q>Fun Fact: The aftermath of an Earthquake is sometimes more detrimental to the location than the actual thing itself</q>";
quotes[5]="<q>Fun Fact: Each year, Southern California has 10,000 earthquakes</q>";
quotes[6]="<q>Fun Fact: The San Andreas Fault is not a fault line, but a fault zone</q>";
quotes[7]="<q>Fun Fact: Subduction is the process of an oceanic lithosphere subducting under a continental lithosphere</q>";
quotes[8]="<q>Fun Fact: Antarctica experiences ice-quakes</q>";
quotes[9]="<q>Fun Fact: The fastest wave of earthquakes is the P-wave: the first wave of the earthquake to arrive</q>";
quotes[10]="<q>Fun Fact: A tsunami is a sea wave caused by an underwater earthquake</q>";

//Display quuotes on results page
function getQuote(){
        let output = "";
        let quotesIndex = Math.floor(Math.random() * quotes.length);
        output += quotes[quotesIndex] + "<br>";
        document.getElementById("result").innerHTML = output;
}

//start game
function start_game(){
    localStorage.setItem("name", '');
    var name  = document.getElementById("name").value;
    if(name.length > 0)
    {
        localStorage.setItem("name", name);
        goToNextPage('FirstPage.html')
    }
    else{
        alert("Please input your name");
    }
   
}

//display name
function display_name(){
   document.getElementById("username").innerHTML = localStorage.getItem("name","There");
    localStorage.setItem('houses_stage', 0);
    localStorage.setItem('stage', 0);
}
