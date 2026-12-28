import { useState, useRef, useEffect } from 'react'

import {
  FileText,
  FolderOpen,
  Quote,
  BriefcaseBusiness,
  Plus,
  Pencil,
  Trash2,
  Save,
  X,
  UserRound,
  Inbox,
  ExternalLink
} from 'lucide-react'

import { get, save, list } from './api'
import './styles/manage.css'


const names = {
  posts: 'Blog posts',
  projects: 'Portfolio projects',
  testimonials: 'Testimonials',
  jobs: 'Job listings'
}

const singularNames = {
  posts: 'blog post',
  projects: 'project',
  testimonials: 'testimonial',
  jobs: 'job listing'
}

const icons = {
  posts: FileText,
  projects: FolderOpen,
  testimonials: Quote,
  jobs: BriefcaseBusiness
}


export default function Manage({ seeds }) {

  const [type, setType] = useState('posts')

  const [edit, setEdit] = useState(null)

  const [, tick] = useState(0)

  const [message, setMessage] = useState('')

  const [isError, setIsError] = useState(false)

  const formRef = useRef(null)

  const rows = get(type, seeds[type])

  const applications = list('applications')

  const id = r => r.slug || r.title


  // Focus the title field when editing

  useEffect(() => {

    if (edit) {
      formRef.current
        ?.querySelector('[name="title"]')
        ?.focus()
    }

  }, [edit])


  // Existing save functionality

  const commit = (v, successMessage) => {

    try {

      save(type, v)

      setEdit(null)

      tick(n => n + 1)

      setIsError(false)

      setMessage(successMessage)

      return true

    } catch {

      setIsError(true)

      setMessage('Could not save. Please try again.')

      return false

    }

  }


  // Add and update content

  const submit = e => {

    e.preventDefault()

    const form = e.currentTarget

    const d = Object.fromEntries(new FormData(form))

    let saved

    if (edit) {

      saved = commit(

        rows.map(r =>
          id(r) === id(edit)
            ? { ...r, ...d }
            : r
        ),

        'Changes saved successfully.'

      )

    } else {

      saved = commit(

        [
          ...rows,
          {
            ...d,
            slug: 'item-' + Date.now()
          }
        ],

        'Item added successfully.'

      )

    }

    if (saved) {
      form.reset()
    }

  }


  // Edit existing item

  const handleEdit = r => {

    setMessage('')

    setIsError(false)

    setEdit(r)

    formRef.current?.scrollIntoView({
      block: 'start'
    })

    formRef.current
      ?.querySelector('[name="title"]')
      ?.focus()

  }


  // Cancel editing

  const cancelEdit = () => {

    setEdit(null)

    setMessage('Editing cancelled.')

    setIsError(false)

    formRef.current
      ?.querySelector('[name="title"]')
      ?.focus()

  }


  // Delete existing item

  const handleDelete = r => {

    if (window.confirm('Delete this item?')) {

      commit(

        rows.filter(x => id(x) !== id(r)),

        'Item deleted successfully.'

      )

    }

  }


  // Open existing PDF resume

  const openResume = a => {

    try {

      const bytes = Uint8Array.from(

        atob(a.resumeData.split(',')[1]),

        c => c.charCodeAt(0)

      )

      const blob = new Blob(
        [bytes],
        { type: 'application/pdf' }
      )

      const url = URL.createObjectURL(blob)

      window.open(url, '_blank', 'noopener,noreferrer')

      setTimeout(() => {
        URL.revokeObjectURL(url)
      }, 60000)

    } catch {

      setIsError(true)

      setMessage('Could not open the resume.')

    }

  }


  return (

    <div className="manage-content">


      {/* Content Management */}

      <section
        aria-labelledby="manage-content-heading"
      >

        <div className="manage-section-heading">

          <h3 id="manage-content-heading">
            Manage content
          </h3>

          <p>
            Add, update and manage your website content.
          </p>

        </div>


        {/* Content Category Buttons */}

        <div
          className="manage-tabs"
          role="group"
          aria-label="Content categories"
        >

          {Object.keys(names).map(k => {

            const Icon = icons[k]

            return (

              <button
                type="button"
                key={k}
                aria-pressed={k === type}
                className={
                  k === type
                    ? 'manage-tab active'
                    : 'manage-tab'
                }
                onClick={() => {

                  setType(k)

                  setEdit(null)

                  setMessage('')

                  setIsError(false)

                }}
              >

                <Icon
                  size={19}
                  aria-hidden="true"
                />

                {names[k]}

              </button>

            )

          })}

        </div>


        {/* Add / Edit Form */}

        <div className="manage-form-card">

          <div className="manage-form-heading">

            <div className="manage-heading-icon">

              {edit ? (

                <Pencil
                  size={25}
                  aria-hidden="true"
                />

              ) : (

                <Plus
                  size={25}
                  aria-hidden="true"
                />

              )}

            </div>

            <div>

              <h4 id="manage-form-heading">

                {edit ? 'Edit' : 'Add'} {singularNames[type]}

              </h4>

              <p>

                {edit
                  ? 'Update the selected content details.'
                  : 'Enter the content details below.'}

              </p>

            </div>

          </div>


          <form
            ref={formRef}
            key={type + (edit ? id(edit) : 'new')}
            onSubmit={submit}
            aria-labelledby="manage-form-heading"
          >

            <label htmlFor="manage-title">

              Title

            </label>

            <input
              id="manage-title"
              name="title"
              required
              defaultValue={edit?.title}
            />


            {['posts', 'projects'].includes(type) && (

              <>

                <label htmlFor="manage-category">
                  Category
                </label>

                <input
                  id="manage-category"
                  name="cat"
                  required
                  defaultValue={edit?.cat}
                />

              </>

            )}


            {type === 'projects' && (

              <>

                <label htmlFor="manage-technology">
                  Technology
                </label>

                <input
                  id="manage-technology"
                  name="tech"
                  required
                  defaultValue={edit?.tech}
                />

              </>

            )}


            <label htmlFor="manage-text">
              Text
            </label>

            <textarea
              id="manage-text"
              name="text"
              rows={5}
              required
              defaultValue={edit?.text}
            />


            <div className="manage-form-actions">

              <button
                type="submit"
                className="manage-primary-button"
              >

                {edit ? (

                  <Save
                    size={18}
                    aria-hidden="true"
                  />

                ) : (

                  <Plus
                    size={18}
                    aria-hidden="true"
                  />

                )}

                {edit ? 'Save changes' : 'Add item'}

              </button>


              {edit && (

                <button
                  type="button"
                  className="manage-cancel-button"
                  onClick={cancelEdit}
                >

                  <X
                    size={18}
                    aria-hidden="true"
                  />

                  Cancel

                </button>

              )}

            </div>

          </form>

        </div>


        {/* Accessible Status Message */}

        <p
          role="status"
          className={
            message
              ? `manage-feedback ${isError ? 'error' : 'success'}`
              : 'manage-feedback'
          }
        >

          {message}

        </p>


        {/* Existing Content Records */}

        <div className="manage-records-heading">

          <h4>{names[type]}</h4>

          <span className="manage-record-count">
            {rows.length} items
          </span>

        </div>


        {rows.length > 0 ? (

          <div className="manage-records-list">

            {rows.map(r => (

              <article
                className="manage-record-card"
                key={id(r)}
              >

                {r.cat && (

                  <span className="manage-category">
                    {r.cat}
                  </span>

                )}

                <h5>{r.title}</h5>

                <p className="manage-record-text">
                  {r.text}
                </p>


                {r.tech && (

                  <div className="manage-technology">

                    <strong>Technology:</strong>

                    <span>{r.tech}</span>

                  </div>

                )}


                <div className="manage-record-actions">

                  <button
                    type="button"
                    className="manage-edit-button"
                    aria-label={`Edit ${r.title}`}
                    onClick={() => handleEdit(r)}
                  >

                    <Pencil
                      size={17}
                      aria-hidden="true"
                    />

                    Edit

                  </button>

                  <button
                    type="button"
                    className="manage-delete-button"
                    aria-label={`Delete ${r.title}`}
                    onClick={() => handleDelete(r)}
                  >

                    <Trash2
                      size={17}
                      aria-hidden="true"
                    />

                    Delete

                  </button>

                </div>

              </article>

            ))}

          </div>

        ) : (

          <div className="manage-empty">

            <Inbox
              size={36}
              aria-hidden="true"
            />

            <p>No items available.</p>

          </div>

        )}

      </section>


      {/* Career Applications */}

      <section
        className="manage-applications"
        aria-labelledby="manage-applications-heading"
      >

        <div className="manage-records-heading">

          <div>

            <h3 id="manage-applications-heading">
              Career applications
            </h3>

            <p>
              Review submitted applications and resumes.
            </p>

          </div>

          <span className="manage-record-count">
            {applications.length} applications
          </span>

        </div>


        {applications.length > 0 ? (

          <div className="manage-applications-list">

            {applications.map((a, i) => (

              <article
                className="manage-application-card"
                key={i}
              >

                <div className="manage-applicant-header">

                  <div className="manage-applicant-avatar">

                    <UserRound
                      size={26}
                      aria-hidden="true"
                    />

                  </div>

                  <div>

                    <h4>{a.name}</h4>

                    <p>{a.email}</p>

                  </div>

                </div>


                <dl className="manage-applicant-details">

                  <div>

                    <dt>Phone</dt>

                    <dd>{a.phone}</dd>

                  </div>

                  <div>

                    <dt>Applied role</dt>

                    <dd>{a.role}</dd>

                  </div>

                </dl>


                <details className="manage-resume-details">

                  <summary>

                    View resume details

                  </summary>

                  <div className="manage-resume-content">

                    {a.resumeData ? (

                      <>

                        <p className="manage-resume-name">

                          <FileText
                            size={20}
                            aria-hidden="true"
                          />

                          {a.resume || 'PDF resume'}

                        </p>

                        <button
                          type="button"
                          className="manage-primary-button"
                          aria-label={`Open resume for ${a.name} in a new tab`}
                          onClick={() => openResume(a)}
                        >

                          Open resume (new tab)

                          <ExternalLink
                            size={17}
                            aria-hidden="true"
                          />

                        </button>

                      </>

                    ) : (

                      <p>
                        Resume file not saved: {a.resume}
                      </p>

                    )}

                  </div>

                </details>

              </article>

            ))}

          </div>

        ) : (

          <div className="manage-empty">

            <BriefcaseBusiness
              size={36}
              aria-hidden="true"
            />

            <h4>No applications yet</h4>

            <p>
              Submitted career applications will appear here.
            </p>

          </div>

        )}

      </section>

    </div>

  )

}