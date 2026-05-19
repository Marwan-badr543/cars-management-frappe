# Copyright (c) 2026, Marwan Badr and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document


class FinalBooking(Document):
	def validate(self):
		if not self.rate:
			frappe.throw("please fill in the rate field.")

		total_distance = 0
		for i in self.items:
			total_distance += i.distance

		self.total_amount = total_distance * self.rate