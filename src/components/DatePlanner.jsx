/**
 * DatePlanner.jsx — Kalender Romantis & Activity Picker
 *
 * 4 langkah:
 * 1. Kalender bulan ini dengan aksen hati
 * 2. Pilih waktu (time slot chips)
 * 3. Pilih aktivitas (kartu cute)
 * 4. Konfirmasi: copy invite, download .ics, buka Google Calendar
 *
 * Claymorphic buttons + glassmorphism overlays
 * Semua animasi respect reducedMotion
 */

import { useState, useCallback, useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { useApp } from '../context/AppContext'
import { strings } from '../content/strings'

export default function DatePlanner() {
    const { t, lang, reducedMotion } = useApp()

    const [step, setStep] = useState(1)
    const [selectedDate, setSelectedDate] = useState(null)
    const [selectedDateObj, setSelectedDateObj] = useState(null)
    const [selectedTime, setSelectedTime] = useState(null)
    const [selectedActivity, setSelectedActivity] = useState(null)
    const [copied, setCopied] = useState(false)
    const cardRef = useRef(null)

    // ── Data kalender ──
    const today = new Date()
    const year = today.getFullYear()
    const month = today.getMonth()
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    const firstDayOfWeek = new Date(year, month, 1).getDay()
    const monthName = today.toLocaleString(lang === 'id' ? 'id-ID' : 'en-US', { month: 'long', year: 'numeric' })
    const weekdays = strings.weekdays[lang] || strings.weekdays.en

    // Buat array hari (dengan padding kosong di awal)
    const calendarDays = []
    for (let i = 0; i < firstDayOfWeek; i++) calendarDays.push(null)
    for (let d = 1; d <= daysInMonth; d++) calendarDays.push(d)

    // ── Animasi masuk tiap step ──
    useEffect(() => {
        if (cardRef.current && !reducedMotion) {
            gsap.fromTo(cardRef.current,
                { opacity: 0, y: 30, scale: 0.95 },
                { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.7)' }
            )
        }
    }, [step, reducedMotion])

    // ── Handler pilih tanggal ──
    const handleDateClick = useCallback((day) => {
        const d = new Date(year, month, day)
        const dateStr = d.toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-GB', {
            weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
        })
        setSelectedDate(dateStr)
        setSelectedDateObj(d)
        setTimeout(() => setStep(2), 300)
    }, [year, month, lang])

    // ── Handler pilih waktu ──
    const handleTimeClick = useCallback((slot) => {
        setSelectedTime(slot)
        setTimeout(() => setStep(3), 300)
    }, [])

    // ── Handler pilih aktivitas ──
    const handleActivityClick = useCallback((act) => {
        setSelectedActivity(act)
        setTimeout(() => setStep(4), 300)
    }, [])

    // ── Generate file .ics ──
    const generateICS = useCallback(() => {
        if (!selectedDateObj || !selectedTime) return

        const startDate = new Date(selectedDateObj)
        startDate.setHours(selectedTime.hour, 0, 0)
        const endDate = new Date(startDate)
        endDate.setHours(startDate.getHours() + 2)

        const pad = (n) => String(n).padStart(2, '0')
        const formatDT = (d) =>
            `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`

        const activityName = t(selectedActivity)
        const ics = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//Valentine Story//Date Planner//EN',
            'BEGIN:VEVENT',
            `DTSTART:${formatDT(startDate)}`,
            `DTEND:${formatDT(endDate)}`,
            `SUMMARY:Date: ${activityName} 💖`,
            `DESCRIPTION:Our special date! Can't wait! 💖`,
            'LOCATION:TBD',
            'STATUS:CONFIRMED',
            'END:VEVENT',
            'END:VCALENDAR',
        ].join('\r\n')

        const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = 'our_date.ics'
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
    }, [selectedDateObj, selectedTime, selectedActivity, t])

    // ── Google Calendar link ──
    const getGoogleCalURL = useCallback(() => {
        if (!selectedDateObj || !selectedTime) return '#'

        const startDate = new Date(selectedDateObj)
        startDate.setHours(selectedTime.hour, 0, 0)
        const endDate = new Date(startDate)
        endDate.setHours(startDate.getHours() + 2)

        const pad = (n) => String(n).padStart(2, '0')
        const formatGCal = (d) =>
            `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`

        const activityName = t(selectedActivity)
        const params = new URLSearchParams({
            action: 'TEMPLATE',
            text: `Date: ${activityName} 💖`,
            dates: `${formatGCal(startDate)}/${formatGCal(endDate)}`,
            details: 'Our special date! Can\'t wait! 💖',
            location: 'TBD',
        })
        return `https://calendar.google.com/calendar/render?${params.toString()}`
    }, [selectedDateObj, selectedTime, selectedActivity, t])

    // ── Copy invite text ──
    const copyInvite = useCallback(async () => {
        const timeName = t(selectedTime)
        const activityName = t(selectedActivity)
        const template = strings.datePlanner.inviteTemplate[lang] || strings.datePlanner.inviteTemplate.en
        const text = template(selectedDate, timeName, activityName)

        try {
            await navigator.clipboard.writeText(text)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        } catch {
            // Fallback
            const ta = document.createElement('textarea')
            ta.value = text
            document.body.appendChild(ta)
            ta.select()
            document.execCommand('copy')
            document.body.removeChild(ta)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        }
    }, [selectedDate, selectedTime, selectedActivity, t, lang])

    // ── Hover tilt effect ──
    const handleTilt = useCallback((e) => {
        if (reducedMotion) return
        const rect = e.currentTarget.getBoundingClientRect()
        const x = (e.clientX - rect.left) / rect.width - 0.5
        const y = (e.clientY - rect.top) / rect.height - 0.5
        e.currentTarget.style.transform = `perspective(600px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-2px)`
    }, [reducedMotion])

    const resetTilt = useCallback((e) => {
        e.currentTarget.style.transform = ''
    }, [])

    return (
        <div className="date-planner-v2" ref={cardRef}>

            {/* ══ Step 1: Kalender ══ */}
            {step === 1 && (
                <div className="planner-step-v2">
                    <h3 className="planner-title-v2">{t(strings.datePlanner.title)}</h3>
                    <p className="planner-instr">{t(strings.datePlanner.selectDate)}</p>

                    <div className="calendar-v2">
                        <div className="calendar-month-header">{monthName}</div>
                        <div className="calendar-weekdays">
                            {weekdays.map(d => (
                                <span key={d} className="calendar-weekday">{d}</span>
                            ))}
                        </div>
                        <div className="calendar-grid-v2">
                            {calendarDays.map((day, i) => {
                                if (!day) return <span key={`empty-${i}`} className="cal-empty" />
                                const isToday = day === today.getDate()
                                const isPast = day < today.getDate()
                                return (
                                    <button
                                        key={day}
                                        className={`cal-day-v2 ${isToday ? 'cal-today' : ''} ${isPast ? 'cal-past' : ''}`}
                                        disabled={isPast}
                                        onClick={() => handleDateClick(day)}
                                        onMouseMove={handleTilt}
                                        onMouseLeave={resetTilt}
                                        aria-label={`${day} ${monthName}`}
                                    >
                                        {day}
                                        {isToday && <span className="cal-heart" aria-hidden="true">♥</span>}
                                    </button>
                                )
                            })}
                        </div>
                    </div>
                </div>
            )}

            {/* ══ Step 2: Time Slots ══ */}
            {step === 2 && (
                <div className="planner-step-v2">
                    <h3 className="planner-title-v2">{t(strings.datePlanner.selectTime)}</h3>
                    <p className="planner-date-chosen">📅 {selectedDate}</p>
                    <div className="time-slots-grid">
                        {strings.datePlanner.timeSlots.map((slot, i) => (
                            <button
                                key={i}
                                className="time-chip"
                                onClick={() => handleTimeClick(slot)}
                                onMouseMove={handleTilt}
                                onMouseLeave={resetTilt}
                                aria-label={t(slot)}
                            >
                                {t(slot)}
                            </button>
                        ))}
                    </div>
                    <button className="planner-back" onClick={() => setStep(1)} aria-label="Back">
                        ← {lang === 'id' ? 'Kembali' : 'Back'}
                    </button>
                </div>
            )}

            {/* ══ Step 3: Aktivitas ══ */}
            {step === 3 && (
                <div className="planner-step-v2">
                    <h3 className="planner-title-v2">{t(strings.datePlanner.selectActivity)}</h3>
                    <p className="planner-date-chosen">📅 {selectedDate} · {t(selectedTime)}</p>
                    <div className="activity-cards-grid">
                        {strings.datePlanner.activities.map((act, i) => (
                            <button
                                key={i}
                                className="activity-card-v2"
                                onClick={() => handleActivityClick(act)}
                                onMouseMove={handleTilt}
                                onMouseLeave={resetTilt}
                                aria-label={t(act)}
                            >
                                <span className="activity-card-emoji" aria-hidden="true">{act.emoji}</span>
                                <span className="activity-card-label">{t(act)}</span>
                            </button>
                        ))}
                    </div>
                    <button className="planner-back" onClick={() => setStep(2)} aria-label="Back">
                        ← {lang === 'id' ? 'Kembali' : 'Back'}
                    </button>
                </div>
            )}

            {/* ══ Step 4: Konfirmasi ══ */}
            {step === 4 && (
                <div className="planner-step-v2 planner-confirm-v2">
                    <div className="confirm-glass-card">
                        <div className="confirm-icon-big" aria-hidden="true">💖</div>
                        <h3 className="confirm-title-v2">{t(strings.datePlanner.confirm.title)}</h3>
                        <p className="confirm-subtitle-v2">{t(strings.datePlanner.confirm.subtitle)}</p>

                        <div className="confirm-details">
                            <p>📅 {selectedDate}</p>
                            <p>⏰ {t(selectedTime)}</p>
                            <p>🎯 {t(selectedActivity)}</p>
                        </div>

                        <div className="confirm-actions-v2">
                            <button
                                className="btn-clay btn-clay--action"
                                onClick={copyInvite}
                                aria-label={t(strings.datePlanner.confirm.copyInvite)}
                            >
                                {copied ? t(strings.datePlanner.confirm.copied) : t(strings.datePlanner.confirm.copyInvite)}
                            </button>
                            <button
                                className="btn-clay btn-clay--action btn-clay--primary"
                                onClick={generateICS}
                                aria-label={t(strings.datePlanner.confirm.downloadIcs)}
                            >
                                {t(strings.datePlanner.confirm.downloadIcs)}
                            </button>
                            <a
                                className="btn-clay btn-clay--action btn-clay--link"
                                href={getGoogleCalURL()}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={t(strings.datePlanner.confirm.googleCal)}
                            >
                                {t(strings.datePlanner.confirm.googleCal)}
                            </a>
                        </div>
                    </div>
                    <button className="planner-back" onClick={() => setStep(3)} aria-label="Back">
                        ← {lang === 'id' ? 'Kembali' : 'Back'}
                    </button>
                </div>
            )}
        </div>
    )
}
