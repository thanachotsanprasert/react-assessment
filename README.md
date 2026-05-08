Understanding | Assessment-React

Pages
- Home
- User
- Admin

Owner is a static page so we don’t need anything for it yet.

First, I will make MainLayout (which will include Header + SectionContent).

In this project, we don’t need any Context. We will do with simple state + react-router-dom.

App should include all the routes in it. Then I can begin the first phase.

---

- Setup routes in App
- Make MainLayout component which will take care of the layout, including Header + Outlet
- Make Home and Owner pages with the proper routes
- Prepare Titles for Home, User, and Admin pages

---

- Add buttons with onClick, also useNavigate for 2 new page-level components. (These components will just change Title, so it is okay to do them together.)

---

## Next, User.jsx (fetch, store and display)

Use 4 Hooks (3 useState, 1 useEffect)

- useEffect: Always use useEffect for fetch. Unless you already have all your data in your global store. Empty dependency array for the first render.
- 3 useState:

1. members: Our data store. We use it first in the Try part with setMembers(data). Save data and display all of them with .map()

2. isLoading: Boolean to check whether the page is loading. Will help us to rerender while fetching, and stop the loading status after finishing or getting an error.

3. error: For error handling (null || error.message)

As a result, if we get the data, and !isLoading and !error -> we will show our UI. In case of state changing -> re-render will occur automatically.

---

## Next, Admin.jsx (just UI)

- Copy+paste from User.jsx
- Make a form for creating a member
- Add Admin CRUD fields in the display table

---

## Now let's add the first of our CRUD function

Delete

- Will delete some person’s data (it is for educational purposes)

- Also, I will make one more useState in order to help with the first page load and refetch after deletion. The name of it will be refreshTrigger.

- Prepare 3 useState for the next phase: create and update.

```
const [name, setName] = useState('')
const [lastName, setLastName] = useState('')
const [position, setPosition] = useState('')
```

Now, I definitely need to commit because soon my application will crash.

---

## Now we will add the second phase of our CRUD

Create

- Set values and onClick to switch our states to 'create new member'.
- Handle submit button in the form.
- Clear form values after sending them.