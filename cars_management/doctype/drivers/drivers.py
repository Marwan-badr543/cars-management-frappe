# Copyright (c) 2026, Marwan Badr and contributors
# For license information, please see license.txt

# import frappe
from frappe.model.document import Document


class Drivers(Document):
	def before_save(self):
		if self.driver_name :
			self.driver_name = self.driver_name.title().strip()
		if self.phone_number:
			self.phone_number = self.phone_number.strip()	
			
	@property			
	def name_phone(self):
		return f"{self.driver_name} {self.phone_number}"