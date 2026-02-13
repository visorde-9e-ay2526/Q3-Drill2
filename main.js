//write the function to get the area of a circle
function area(){
    var radius = document.getElementById("Radius").value;
    var area = Math.PI*(radius**2);
    document.getElementById("Area").value=area;
}