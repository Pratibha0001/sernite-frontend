import { Link } from 'react-router-dom'

import {
  UserRound,
  ClipboardList,
  Code2,
  Palette,
  MessagesSquare,
  ClipboardCheck,
  Users,
  ArrowRight
} from 'lucide-react'

import { Page } from '../ui'
import '../styles/team.css'

const team = [
  {
    name: 'Project management',
    role: 'Project Manager',
    description: 'Planning and communication.',
    skills: ['Project planning', 'Communication'],
    icon: ClipboardList
  },
  {
    name: 'Engineering',
    role: 'Full Stack Developer',
    description: 'React and Node.js.',
    skills: ['React', 'Node.js'],
    icon: Code2
  },
  {
    name: 'Product design',
    role: 'Designer',
    description: 'Research and interfaces.',
    skills: ['Research', 'UI design'],
    icon: Palette
  }
]

const values = [
  {
    title: 'Open communication',
    icon: MessagesSquare
  },
  {
    title: 'Collaborative reviews',
    icon: ClipboardCheck
  },
  {
    title: 'Teamwork',
    icon: Users
  }
]

export default function Team() {
  return (

    <Page
      title="Our team"
      intro="Meet the roles behind our collaborative development process."
    >

      {/* Team Members */}

      <section
        className="team-page-section"
        aria-labelledby="team-page-heading"
      >

        <div className="team-page-heading">

          <span className="team-page-eyebrow">
            MEET OUR TEAM
          </span>

          <h2 id="team-page-heading">
            The skills behind our work
          </h2>

          <p>
            Illustrative team roles; real profiles will be added after client approval.
          </p>

        </div>

        <div className="team-page-grid">

          {team.map(member => {

            const RoleIcon = member.icon

            return (

              <article
                className="team-member-card"
                key={member.name}
              >

                {/* Profile Placeholder */}

                <div className="team-member-cover">

                  <div className="team-member-avatar">

                    <UserRound
                      size={65}
                      strokeWidth={1.4}
                      aria-hidden="true"
                    />

                  </div>

                  <div className="team-member-role-icon">

                    <RoleIcon
                      size={23}
                      aria-hidden="true"
                    />

                  </div>

                </div>


                {/* Member Information */}

                <div className="team-member-content">

                  <h3>{member.name}</h3>

                  <p className="team-member-role">
                    {member.role}
                  </p>

                  <p className="team-member-description">
                    {member.description}
                  </p>

                  <ul
                    className="team-member-skills"
                    aria-label={`${member.name} skills`}
                  >

                    {member.skills.map(skill => (

                      <li key={skill}>
                        {skill}
                      </li>

                    ))}

                  </ul>

                </div>

              </article>

            )
          })}

        </div>

      </section>


      {/* Team Values */}

      <section
        className="team-values-section"
        aria-labelledby="team-values-heading"
      >

        <div className="team-page-heading">

          <span className="team-page-eyebrow">
            OUR WORK CULTURE
          </span>

          <h2 id="team-values-heading">
            How we work together
          </h2>

        </div>

        <div className="team-values-grid">

          {values.map(value => {

            const Icon = value.icon

            return (

              <div
                className="team-value-card"
                key={value.title}
              >

                <div className="team-value-icon">

                  <Icon
                    size={30}
                    aria-hidden="true"
                  />

                </div>

                <h3>{value.title}</h3>

              </div>

            )
          })}

        </div>

      </section>


      {/* Careers CTA */}

      <section
        className="team-page-cta"
        aria-labelledby="team-cta-heading"
      >

        <div>

          <span className="team-page-eyebrow">
            GROW WITH US
          </span>

          <h2 id="team-cta-heading">
            Want to be part of our team?
          </h2>

          <p>
            Explore career opportunities at Sernite.
          </p>

        </div>

        <Link
          to="/careers"
          className="team-careers-link"
        >

          Explore careers

          <ArrowRight
            size={18}
            aria-hidden="true"
          />

        </Link>

      </section>

    </Page>

  )
}