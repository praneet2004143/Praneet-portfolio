import React from 'react'
import { IdCard, MapPin, GraduationCap, BriefcaseBusiness, Mail } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { personalInfo } from '../data/portfolioData'
import '../styles/PersonalInfo.css'

/**
 * PersonalInfo Section Component
 * Displays essential personal information cards (Location, Qualification, Role, Email).
 */
export default function PersonalInfo() {
  const infoCards = [
    {
      icon: MapPin,
      label: 'Location',
      value: personalInfo.location,
    },
    {
      icon: GraduationCap,
      label: 'Qualification',
      value: personalInfo.qualification,
    },
    {
      icon: BriefcaseBusiness,
      label: 'Primary Role',
      value: personalInfo.headline,
    },
    {
      icon: Mail,
      label: 'Email',
      value: personalInfo.email,
    },
  ]

  return (
    <section id="personal-info" className="section-wrap scroll-mt-24 pt-2">
      <SectionHeading
        icon={IdCard}
        eyebrow="Quick details"
        title="Personal Information"
        description="A few professional details to help you get to know me and connect."
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {infoCards.map((item) => (
          <div
            key={item.label}
            className="personal-info-card panel card-hover flex items-start gap-3.5 p-5"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-blue-50 text-brand">
              <item.icon size={20} />
            </span>
            <div>
              <span className="personal-info-label block text-xs font-semibold">
                {item.label}
              </span>
              <span className="personal-info-value mt-1 block text-sm font-extrabold">
                {item.value}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
