# Copyright (c) 2026, Marwan Badr and contributors
# For license information, please see license.txt

# pyrefly: ignore [missing-import]
import frappe


def execute(filters=None):
    """
    Fetches all revenues by make existing in the Vehicle doctype and the total amount (revenue) from the Final Booking doctype.
    Supports filtering by make, vehicle, and booking date range.
    """
    if not filters:
        filters = {}

    columns = [
        {"fieldname": "make", "label": "Make", "fieldtype": "Data", "width": 200},
        {"fieldname": "booking_count", "label": "Number of Bookings", "fieldtype": "Int", "width": 150},
        {"fieldname": "total_revenue", "label": "Total Revenue", "fieldtype": "Currency", "width": 150},
    ]

    # Filter vehicles by make if provided
    vehicle_filters = {}
    if filters.get("make"):
        vehicle_filters["make"] = ["like", f"%{filters.get('make')}%"]

    # Fetch all matching vehicles to map vehicle name to make
    vehicles = frappe.get_all("Vehicle", fields=["name", "make"], filters=vehicle_filters)

    # Map each vehicle to its make and collect all unique makes
    vehicle_to_make = {}
    all_makes = set()
    for v in vehicles:
        if v.make:
            make = v.make.strip()
            vehicle_to_make[v.name] = make
            all_makes.add(make)

    # Initialize totals for all makes found in the Vehicle doctype
    make_totals = {make: {"count": 0, "total": 0.0} for make in all_makes}

    # Build booking filters
    booking_filters = {"docstatus": ("!=", 2)}

    if filters.get("vehicle"):
        booking_filters["vehicle"] = filters.get("vehicle")

    if filters.get("from_date") and filters.get("to_date"):
        booking_filters["creation"] = ["between", [filters.get("from_date"), filters.get("to_date") + " 23:59:59.999999"]]
    elif filters.get("from_date"):
        booking_filters["creation"] = (">=", filters.get("from_date"))
    elif filters.get("to_date"):
        booking_filters["creation"] = ("<=", filters.get("to_date") + " 23:59:59.999999")

    # Fetch bookings that match the criteria
    bookings = frappe.get_all(
        "Final Booking",
        fields=["vehicle", "total_amount"],
        filters=booking_filters
    )

    # Accumulate totals
    for booking in bookings:
        if booking.vehicle:
            make = vehicle_to_make.get(booking.vehicle)
            if make:
                make_totals[make]["count"] += 1
                make_totals[make]["total"] += booking.total_amount or 0.0

    # Format data for the report
    data = []
    for make in sorted(all_makes):
        data.append({
            "make": make,
            "booking_count": make_totals[make]["count"],
            "total_revenue": make_totals[make]["total"],
        })

    # Sort by total revenue (highest first)
    data.sort(key=lambda x: x["total_revenue"], reverse=True)

    # ---------------------------------------------
    # Prepare Chart Data
    # ---------------------------------------------
    labels = [row["make"] for row in data]
    revenue_dataset = [row["total_revenue"] for row in data]

    chart = {
        "data": {
            "labels": labels,
            "datasets": [
                {"name": "Total Revenue", "values": revenue_dataset}
            ]
        },
        "type": "donut",
        "colors": ["#1abc9c"]
    }

    # ---------------------------------------------
    # Prepare Report Summary
    # ---------------------------------------------
    total_rev = sum(row["total_revenue"] for row in data)
    total_bookings = sum(row["booking_count"] for row in data)
    avg_rev = (total_rev / total_bookings) if total_bookings > 0 else 0.0

    report_summary = [
        {
            "value": total_rev,
            "label": "Total Revenue",
            "datatype": "Currency",
        },
        {
            "value": total_bookings,
            "label": "Total Bookings",
            "datatype": "Int",
        },
        {
            "value": avg_rev,
            "label": "Average Booking Value",
            "datatype": "Currency",
        }
    ]

    return columns, data, None, chart, report_summary

