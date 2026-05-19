// Copyright (c) 2026, Marwan Badr and contributors
// For license information, please see license.txt

frappe.query_reports["revenue by make"] = {
	"filters": [
		{
			"fieldname": "make",
			"label": __("Make"),
			"fieldtype": "Data",
			"width": 100
		},
		{
			"fieldname": "vehicle",
			"label": __("Vehicle"),
			"fieldtype": "Link",
			"options": "Vehicle",
			"width": 100
		},
		{
			"fieldname": "from_date",
			"label": __("From Date"),
			"fieldtype": "Date",
			"width": 100
		},
		{
			"fieldname": "to_date",
			"label": __("To Date"),
			"fieldtype": "Date",
			"width": 100
		}
	]
};

