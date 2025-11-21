class DashboardController < ApplicationController
  def index
    @total_patients = Patient.count
    @total_doctors = Doctor.count
    @total_appointments = Appointment.count
    @todays_appointments = Appointment.where(date: Date.today)
  end
end
