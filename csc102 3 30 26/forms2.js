function checkPattern()
{
    var people = document.getElementById("participants").value;
    if  ( (people >7)  || (people <3))
    {
        document.getElementById("status2").innerHTML = "Invalid # of participants - 3-7";
    }
    location.replace = "forms1.html";
}