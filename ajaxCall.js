//POST REQUEST

$(document).ready(function(){
    $('#postMessage').click(function(e){
        e.preventDefault();

        //get form data
        var titleInput = document.querySelector('input[name="title"]');
        var bodyInput = document.querySelector('textarea[name="body"]');
        var authorInput = document.querySelector('input[name="author"]');
        var categoryInput = document.querySelector('input[name="category_id"]');

        var formData = {
            title: titleInput ? titleInput.value : '',
            body: bodyInput ? bodyInput.value : '',
            author: authorInput ? authorInput.value : '',
            category_id: categoryInput ? categoryInput.value : ''
        };

        console.log('Posting data:', formData);

        //post with ajax
        $.ajax({
            type:"POST",
            url: "api/post/create.php",
            data: JSON.stringify(formData),
            contentType:"application/json",

            success:function(response){
                console.log('Success response:', response);
                alert('successfully posted');
                document.getElementById('apiform').reset();
                // Auto-refresh the message list
                document.getElementById('getMessage').click();
            },
            error:function(xhr, status, error){
                console.log('Error status:', xhr.status);
                console.log('Error response:', xhr.responseText);
                console.log('Error:', error);
                alert('Could not be posted: ' + xhr.responseText);
            }

        });
    });
});
    

//GET REQUEST
$(document).ready(function () {
    $('#getMessage').on('click', function (e) {
        e.preventDefault();

        $.ajax({
            type: "GET",
            url: "api/post/read.php",
            dataType: "json",
            success: function (json) {
                var son = json.filter(function (val) {
                    return (val.id >= 1);
                });

                var html = "";

                son.forEach(function (val) {
                    var keys = Object.keys(val);

                    html += "<div class='cat'>";
                    keys.forEach(function (key) {
                        html += "<strong>" + key + "</strong>: " + val[key] + "<br>";
                    });
                    html += "</div><br>";
                });

                var messageEl = document.querySelector('.message');
                if (messageEl) {
                    messageEl.innerHTML = html;
                }
            },
            error: function (xhr) {
                console.log('GET error:', xhr.status, xhr.responseText);
            }
        });
    });
});

