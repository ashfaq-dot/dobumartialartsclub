//Jquery to handle hover effect on timetable
$(document).ready(function(){
    // When hovering over a timetable cell
    $(".timetable td").hover(
        function(){
            // Get the text of the hovered cell
            var className = $(this).text().trim();
            
            // Highlight all cells with the same text
            $(".timetable td").filter(function(){
                return $(this).text().trim() === className;
            }).addClass("highlight");
        },
        function(){
            // Remove highlight when mouse leaves
            $(".timetable td").removeClass("highlight");
        }
    );
});