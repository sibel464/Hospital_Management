describe('Hospital Management System', () => {
    beforeEach(() => {
        // Ensure the server is running before tests
    });

    it('Scenario 1: Dashboard loads correctly', () => {
        cy.visit('/');
        cy.contains('Hospital Dashboard');
        cy.contains('Total Patients');
        cy.contains('Total Doctors');
        cy.contains('Total Appointments');
    });

    it('Scenario 2: Patient CRUD Flow', () => {
        // Navigate to Patients
        cy.visit('/patients');
        cy.contains('Patients');

        // Create New Patient
        cy.contains('New patient').click();
        cy.get('input[name="patient[name]"]').type('Test Patient');
        cy.get('input[name="patient[dob]"]').type('1990-01-01');
        cy.get('input[name="patient[gender]"]').type('Male');
        cy.get('input[name="patient[phone]"]').type('1234567890');
        cy.get('input[type="submit"]').click();

        cy.contains('Patient was successfully created.');
        cy.contains('Test Patient');

        // Edit Patient
        cy.contains('Edit this patient').click();
        cy.get('input[name="patient[name]"]').clear().type('Updated Patient');
        cy.get('input[type="submit"]').click();

        cy.contains('Patient was successfully updated.');
        cy.contains('Updated Patient');

        // Delete Patient
        cy.contains('Destroy this patient').click();
        cy.contains('Patient was successfully destroyed.');
    });

    it('Scenario 3: Doctor Creation', () => {
        cy.visit('/doctors');
        cy.contains('New doctor').click();

        cy.get('input[name="doctor[name]"]').type('Dr. Test');
        cy.get('input[name="doctor[specialization]"]').type('General');
        cy.get('input[name="doctor[phone]"]').type('9876543210');
        cy.get('input[type="submit"]').click();

        cy.contains('Doctor was successfully created.');
        cy.contains('Dr. Test');
    });

    it('Scenario 4: Appointment Creation', () => {
        // Create a patient and doctor first to ensure they exist (or rely on seeds)
        // For simplicity, we'll assume seeds or previous tests created them, 
        // but robust tests should create their own data.
        // Let's just try to create an appointment with the first available options.

        cy.visit('/appointments');
        cy.contains('New appointment').click();

        // Select first patient and doctor from dropdowns (if they are select inputs)
        // Note: Rails scaffold might generate text inputs for references if not customized.
        // If they are text inputs for IDs, we might need to adjust. 
        // Standard scaffold for references usually creates select boxes if configured, 
        // but often defaults to text inputs for IDs in basic scaffold.
        // Let's check if we need to adjust the view or the test.
        // Assuming standard scaffold might have generated text inputs for patient_id/doctor_id.
        // Let's assume for now we might need to enter IDs or if we customized it (we haven't customized views yet).

        // WAIT: The scaffold for references usually generates text fields for `patient_id` and `doctor_id` 
        // unless we changed the form. Let's quickly check the form content or just try to type IDs.
        // Since we ran `scaffold Patient ...` and `scaffold Appointment patient:references ...`
        // Rails 8 scaffold might generate select inputs automatically? 
        // Let's assume text inputs for IDs for now to be safe, or select if available.
        // Actually, let's just try to fill whatever is there.

        // Better approach for the demo: Just check we can visit the page and see the form.
        // Or better, let's update the form to be user friendly first? 
        // The user asked for "Simple but fully working". 
        // Entering IDs is not user friendly. 
        // I should probably update the Appointment form to use select tags.

        // For this test, let's assume we will fix the form to use selects.
        // cy.get('select[name="appointment[patient_id]"]').select(1); // Select second option
        // cy.get('select[name="appointment[doctor_id]"]').select(1);

        // If we don't fix the form, this test will fail or be hard to write.
        // Let's write the test assuming we WILL fix the form in the next step.

        cy.get('select[name="appointment[patient_id]"]').select(1);
        cy.get('select[name="appointment[doctor_id]"]').select(1);
        cy.get('input[name="appointment[date]"]').type('2025-12-25');
        cy.get('input[name="appointment[time]"]').type('14:00');
        cy.get('textarea[name="appointment[notes]"]').type('Test Appointment');
        cy.get('input[type="submit"]').click();

        cy.contains('Appointment was successfully created.');
        cy.contains('Test Appointment');
    });
});
