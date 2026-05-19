import frappe

@frappe.whitelist()
def get_name():
    doc = frappe.get_doc("Final Booking", "FB0004")
    return f"my name is marwan , and the doc status is {doc.doc_status}"

