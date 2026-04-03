function checkCreds()
{
    var first = document.getElementById("fName").value;
    var last = document.getElementById("lName").value;
    var empNum = document.getElementById("empNum").value;
    var password = document.getElementById("PW").value;

    var fullName = first +  " " + last;

    if ((fullName.length > 20) || (fullName.length <2))
    {
        document.getElementById("status").innerHTML = "Invalid name - try again";
    }
    else if ((empNum>999) || (empNum<=0))
    {
        document.getElementById("status").innerHTML = "Invalid employee num  1 - 999";
    }
    else if (password != "UATRocks")
    {
        document.getElementById("status").innerHTML = "Invalid Password - try again";
    }
    else
    {
        document.getElementById("status").innerHTML = "Welcome - credentials validated";
        location.replace("nav1.html");
    }

}