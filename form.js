
$(function()
{
    function buildMailtoBody(fields)
    {
        return fields.map(function(field) {
            return field.label + ': ' + field.value;
        }).join('\n');
    }

    function normalizeFields($form)
    {
        var labelMap = {
            Name: 'Name',
            Email: 'Email',
            phone: 'Phone',
            message: 'Message',
            date: 'Date',
            time: 'Time',
            guests: 'Guests'
        };

        return $form.serializeArray().map(function(item) {
            var label = labelMap[item.name] || item.name;
            return {
                label: label,
                value: item.value
            };
        });
    }

	$('#contact_form').submit(function(e)
            {
                e.preventDefault();

                var $form = $(this);
                var rawNumber = ($form.data('whatsapp') || '+212708039910').toString();
                var phoneNumber = rawNumber.replace(/[^0-9]/g, '');
                var fields = normalizeFields($form);
                var body = buildMailtoBody(fields);

                var whatsappUrl = 'https://wa.me/' + phoneNumber +
                        '?text=' + encodeURIComponent(body);

                $('#success_message').show();
                $('#error_message').hide();

                window.location.href = whatsappUrl;
            });	
});
