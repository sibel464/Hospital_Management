describe('Hospital Management System - Demo Video', () => {
    it('Complete Demo Walkthrough', () => {
        // 1. DASHBOARD - Ana sayfa
        cy.visit('/')
        cy.wait(3000)
        cy.contains('Hospital Dashboard').should('be.visible')
        cy.contains('Total Patients').should('be.visible')
        cy.contains('Total Doctors').should('be.visible')
        cy.contains('Total Appointments').should('be.visible')

        // 2. PATIENTS - Hastalar sayfasına git
        cy.wait(2000)
        cy.visit('/patients')
        cy.wait(2000)
        cy.contains('Patients').should('be.visible')

        // 3. NEW PATIENT - Yeni hasta ekle
        cy.wait(1500)
        cy.contains('New patient').click()
        cy.wait(1500)

        // Formu doldur
        cy.get('input[name="patient[name]"]').type('Ahmet Yılmaz', { delay: 100 })
        cy.wait(500)
        cy.get('input[name="patient[dob]"]').type('1995-01-15')
        cy.wait(500)
        cy.get('input[name="patient[gender]"]').type('Erkek', { delay: 100 })
        cy.wait(500)
        cy.get('input[name="patient[phone]"]').type('5323456789', { delay: 100 })
        cy.wait(1500)

        // Hastayı kaydet
        cy.get('input[type="submit"]').click()
        cy.wait(2500)

        // 4. SHOW PATIENT - Hasta detaylarını göster
        cy.contains('Ahmet Yılmaz').should('be.visible')
        cy.wait(2500)

        // 5. EDIT PATIENT - Hastayı düzenle
        cy.contains('Edit this patient').click()
        cy.wait(1500)

        cy.get('input[name="patient[phone]"]').clear()
        cy.wait(500)
        cy.get('input[name="patient[phone]"]').type('5329998877', { delay: 100 })
        cy.wait(1500)

        cy.get('input[type="submit"]').click()
        cy.wait(2500)

        // Patients listesine dön
        cy.visit('/patients')
        cy.wait(1500)

        // 6. DOCTORS - Doktorlar sayfasına git
        cy.visit('/doctors')
        cy.wait(2500)
        cy.contains('Doctors').should('be.visible')

        // 7. NEW DOCTOR - Yeni doktor ekle
        cy.wait(1500)
        cy.contains('New doctor').click()
        cy.wait(1500)

        cy.get('input[name="doctor[name]"]').type('Dr. Ayşe Demir', { delay: 100 })
        cy.wait(500)
        cy.get('input[name="doctor[specialization]"]').type('Kardiyoloji', { delay: 100 })
        cy.wait(500)
        cy.get('input[name="doctor[phone]"]').type('5328887766', { delay: 100 })
        cy.wait(1500)

        cy.get('input[type="submit"]').click()
        cy.wait(2500)

        // 8. APPOINTMENTS - Randevular sayfasına git
        cy.visit('/appointments')
        cy.wait(2500)
        cy.contains('Appointments').should('be.visible')

        // 9. NEW APPOINTMENT - Yeni randevu ekle
        cy.wait(1500)
        cy.contains('New appointment').click()
        cy.wait(1500)

        // Hasta seç
        cy.get('select[name="appointment[patient_id]"]').select(1)
        cy.wait(800)

        // Doktor seç
        cy.get('select[name="appointment[doctor_id]"]').select(1)
        cy.wait(800)

        cy.get('input[name="appointment[date]"]').type('2025-11-23')
        cy.wait(500)
        cy.get('input[name="appointment[time]"]').type('14:00')
        cy.wait(500)
        cy.get('textarea[name="appointment[notes]"]').type('Kontrol muayenesi', { delay: 80 })
        cy.wait(1500)

        cy.get('input[type="submit"]').click()
        cy.wait(2500)

        // 10. DASHBOARD - Ana sayfaya dön
        cy.visit('/')
        cy.wait(3000)

        // Final - İstatistiklerin güncellendiğini göster
        cy.contains('Hospital Dashboard').should('be.visible')
        cy.wait(2000)
    })
})
