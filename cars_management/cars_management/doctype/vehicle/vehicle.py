# Copyright (c) 2026, Marwan Badr and contributors
# For license information, please see license.txt

# import frappe
from frappe.website.website_generator import WebsiteGenerator


class Vehicle(WebsiteGenerator):
	def before_insert(self):
		if self.make:
			self.make = self.make.upper().strip()
		if self.model:
			self.model = self.model.upper().strip()
		if self.license_plat:
			self.license_plat = self.license_plat.upper().strip()
