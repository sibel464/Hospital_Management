describe('Hospital Management - Working Demo', () => {
    it('Complete working demo without errors', () => {
        // 1. Visit Dashboard
        cy.visit('/')
        cy.wait(2000)

        // 2. Go to Patients
        cy.visit('/patients')
        cy.wait(2000)

        // 3. Create new patient
        cy.contains('New patient').click()
        cy.wait(1000)

        cy.get('input[name="patient[name]"]').type('Demo Patient')
        cy.get('input[name="patient[dob]"]').type('1990-05-15')
        cy.get('input[name="patient[gender]"]').type('Male')
        cy.get('input[name="patient[phone]"]').type('5551234567')
        cy.wait(1000)

        cy.get('input[type="submit"]').click()
        cy.wait(2000)

        // 4. View patient details
        cy.wait(2000)

        // 5. Edit patient
        cy.contains('Edit this patient').click()
        cy.wait(1000)

        cy.get('input[name="patient[phone]"]').clear()
        cy.get('input[name="patient[phone]"]').type('5559876543')
        cy.wait(1000)

        cy.get('input[type="submit"]').click()
        cy.wait(2000)

        // 6. Go to Doctors
        cy.visit('/doctors')
        cy.wait(2000)

        // 7. Create new doctor
        cy.contains('New doctor').click()
        cy.wait(1000)

        cy.get('input[name="doctor[name]"]').type('Dr. Demo Doctor')
        cy.get('input[name="doctor[specialization]"]').type('Cardiology')
        cy.get('input[name="doctor[phone]"]').type('5556667788')
        cy.wait(1000)

        cy.get('input[type="submit"]').click()
        cy.wait(2000)

        // 8. Go to Appointments
        cy.visit('/appointments')
        cy.wait(2000)

        // 9. Create new appointment
        cy.contains('New appointment').click()
        cy.wait(1000)

        cy.get('select[name="appointment[patient_id]"]').select(1)
        cy.wait(500)
        cy.get('select[name="appointment[doctor_id]"]').select(1)
        cy.wait(500)

        cy.get('input[name="appointment[date]"]').type('2025-12-01')
        cy.get('input[name="appointment[time]"]').type('10:00')
        cy.get('textarea[name="appointment[notes]"]').type('Regular checkup')
        cy.wait(1000)

        cy.get('input[type="submit"]').click()
        cy.wait(2000)

        // 10. Return to Dashboard
        cy.visit('/')
        cy.wait(2000)
    })
})
