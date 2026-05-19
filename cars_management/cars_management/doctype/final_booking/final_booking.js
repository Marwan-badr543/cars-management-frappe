// Copyright (c) 2026, Marwan Badr and contributors
// For license information, please see license.txt

frappe.ui.form.on("Final Booking", {
	refresh(frm) {
        frm.set_intro("Hello from Marwan");
        if (frm.doc.doc_status != "Accepted") {
            frm.add_custom_button("Accept", () => {
                frm.set_value("doc_status", "Accepted");
                frm.save()
            });
        }

        if (frm.doc.doc_status != "Rejected") {
            frm.add_custom_button("Reject", () => {
                frm.set_value("doc_status", "Rejected");
                frm.save()
            });
        }
        },
      
    doc_status(frm){
        console.log("doc status changed to: " + frm.doc.doc_status)
    },

    rate(frm){
        frm.trigger("update_total_amount")
    },
	
    update_total_amount(frm){
        let total_d = 0;
        for (let item of frm.doc.items) {
            total_d += item.distance
        }

        const total_amount = total_d * frm.doc.rate
        frm.set_value("total_amount", total_amount)
    }

});

frappe.ui.form.on("Ride Booking Item", {
	
    distance(frm, cdt, cdn){
        frm.trigger("update_total_amount")
    },
    items_remove(frm, cdt, cdn){
        frm.trigger("update_total_amount")
    },
});