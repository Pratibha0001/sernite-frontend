// Stable IDs keep illustrations associated with records when titles or order change.
const projects = {'retail-store':'project-retail.webp','clinic-app':'project-clinic.webp','sales-crm':'project-crm.webp'}
const posts = {'mern-basics':'blog-mern.webp','cloud-move':'blog-cloud.webp','good-forms':'blog-forms.webp'}
export const projectImage = project => projects[project.slug]
export const blogImage = post => posts[post.slug] || (post.title?.trim().toLowerCase() === 'how to choose between a web app and a mobile app' ? 'blog-web-mobile.webp' : undefined)
