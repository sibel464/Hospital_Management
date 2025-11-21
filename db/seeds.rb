# Clear existing data
Appointment.destroy_all
Doctor.destroy_all
Patient.destroy_all

# Create Doctors
doctors = []
specializations = ["Cardiology", "Neurology", "Pediatrics", "Orthopedics", "Dermatology"]

5.times do |i|
  doctors << Doctor.create!(
    name: "Dr. #{['Smith', 'Johnson', 'Williams', 'Brown', 'Jones'][i]}",
    specialization: specializations[i],
    phone: "555-010#{i}"
  )
end

puts "Created #{Doctor.count} doctors"

# Create Patients
patients = []
10.times do |i|
  patients << Patient.create!(
    name: "Patient #{i + 1}",
    dob: Date.today - (20..60).to_a.sample.years,
    gender: ['Male', 'Female'].sample,
    phone: "555-020#{i}"
  )
end

puts "Created #{Patient.count} patients"

# Create Appointments
10.times do |i|
  Appointment.create!(
    patient: patients.sample,
    doctor: doctors.sample,
    date: Date.today + (0..7).to_a.sample.days,
    time: "#{rand(9..16)}:00",
    notes: "Routine checkup"
  )
end

# Ensure at least one appointment is today for the dashboard
Appointment.create!(
  patient: patients.first,
  doctor: doctors.first,
  date: Date.today,
  time: "10:00",
  notes: "Urgent consultation"
)

puts "Created #{Appointment.count} appointments"
