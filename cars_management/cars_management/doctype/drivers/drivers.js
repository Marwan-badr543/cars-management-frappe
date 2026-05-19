// Copyright (c) 2026, Marwan Badr and contributors
// For license information, please see license.txt

frappe.ui.form.on("Drivers", {
    refresh(frm) {
        
    },

    say_hello(frm){
        frm.get_field("html_field").$wrapper.append(`
        <div class="text-center">
            <h1>Hello</h1>
        </div>
        `)
    }
});
