import { useState, useEffect } from 'react'
import DataTable from 'react-data-table-component'
import Alert from '~/admin/components/Alert'
import api from '~/services/axios'
import Button from '~/components/Button'
import { useParams } from "react-router";

export default function Menu() {
    const [formData, setFormData] = useState({})
    const [errors, setErrors] = useState({})
    const [menus, setMenus] = useState([])
    const [menu, setMenu] = useState([])
    const [filters, setFilters] = useState({})
    const [parentId, setParentId] = useState({})

    let params = useParams();

    const tableTitles = Object.keys(menus[0] ?? []);

    const filteredTitles = tableTitles.filter((item) => item !== 'created_at' && item !== 'updated_at')

    const columns = [
        //spread kullanılmayınca column iç içe dizi olarak gidiyor, column ise ayrı ayrı column nesnelerinden oluşan bir dizi bekliyor.
        ...filteredTitles.map((title) => ({
            name: title, selector: row => title === 'status'
                ? row.status === 1 ? "Active" : "Passive"
                : row[title]
        })),
        {
            name: 'Actions',
            button: true,
            width: '150px',
            cell: row => (
                <>
                    <Button
                        className="btn-warning btn-sm mr-1"
                        data-toggle="modal"
                        data-target="#editMenuModal"
                        onClick={() => { fetchMenuById(row.id) }}
                    >Edit</Button>

                    <Button
                        className="btn-danger btn-sm"
                        onClick={() => deleteMenu(row.id)
                        }> Delete </Button >
                </>
            ),
        }
    ]

    const data = menus;

    const fetchAllMenu = async () => {
        try {
            const response = await api.get(`/api/dashboard/menu`, {
                params: filters
            })
            setMenus(response.data.menus)
        } catch (error) {
            console.log(error)
        }
    }

    const fetchMenuById = async (id) => {
        try {
            const response = await api.get(`/api/dashboard/menu/` + id)
            setMenu(response.data.menu)
            setFormData(response.data.menu)
            console.log('fetch menü by id:', response.data.menu)

        } catch (error) {
            console.log(error)
        }
    }

    const addMenu = async () => {

        setErrors({})

        try {
            const response = await api.post(`/api/dashboard/menu/`, formData);

            Alert({
                title: 'Success',
                icon: 'success',
                text: response.data.message
            })

            // setMenus(prev => (
            //     prev.map()
            // )
            // )//eklendiktne sonra sayfa yenilenmeden, kayıtın listelenmeisi lazım.


        } catch (error) {
            if (error.response && error.response.status === 422) {
                setErrors(error.response?.data?.errors)
            }

            if (error.response && error.response.status === 500) {
                Alert({
                    title: 'Error',
                    text: error.response?.data?.message,
                    icon: 'error'
                })
            }

        }
    }

    const deleteMenu = async (id) => {
        try {
            const confirmed = await Alert({
                type: 'confirm',
                title: 'Are you sure?',
                text: 'Are you sure you want to delete this menu item?',
                confirmButtonText: 'Yes, delete it.',
                showCancelButton: true,
                cancelButtonText: 'Cancel'
            })

            if (!confirmed) return

            const response = await api.delete(`/api/dashboard/menu/` + id)

            Alert({
                title: 'Success',
                icon: 'success',
                text: response.data.message

            })

            setMenus(prev =>
                prev.filter(item => item.id !== Number(id)
                )
            )
        } catch (error) {
            if (error.response && (error.response.status === 500 || error.response.status === 404)) {
                Alert({
                    title: 'Error',
                    text: error.response?.data?.message,
                    icon: 'error'
                })
            }
        }
    }

    const editMenu = async (id) => {
        try {
            const confirmed = await Alert({
                type: 'confirm',
                title: 'Are you sure?',
                text: 'Are you sure you want to update this menu item?',
                confirmButtonText: 'Yes, update it.',
                showCancelButton: true,
                cancelButtonText: 'Cancel'
            })

            if (!confirmed) return

            const response = await api.put(`/api/dashboard/menu/` + id, formData)

            Alert({
                title: 'Success',
                icon: 'success',
                text: response.data.message

            })
            console.log('update data:', response.data)

            setMenus(prev =>
                prev.map((item) =>
                    item.id === Number(id)
                        ? {
                            ...item,
                            ...formData
                        }
                        : item
                )
            )

        } catch (error) {
            if (error.response && error.response.status === 422) {
                setErrors(error.response?.data?.errors)
            } else if (error.response && (error.response.status === 500 || error.response.status === 404 || error.response.status === 409)) {
                Alert({
                    title: 'Error',
                    text: error.response?.data?.message,
                    icon: 'error'
                })
            }

        }
    }

    const handleForm = (e) => {
        if (e.target.type !== 'checkbox') setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const handleFilters = (e) => {
        setFilters(prev => ({ ...prev, [e.target.name]: e.target.value }))
        console.log(filters)
    }

    const handleSelect = (e) => {
        let parentId = e.target.value

        if (parentId === "") {
            parentId = null
        } else {
            parentId = Number(e.target.value)
        }

        setFormData(prev => ({ ...prev, parent_id: parentId }))
    }

    const handleCheck = (e) => {
        const status = e.target.checked;

        setFormData(prev => ({
            ...prev,
            status: status
        }))
    }

    useEffect(() => {
        fetchAllMenu()
    }, [filters]);
    //filtersta değişiklik olduğunda api tekrar çağırılsın

    return (
        <>
            <div className="content-wrapper">
                {/* Content Header */}
                <section className="content-header">
                    <div className="container-fluid">
                        <div className="row mb-2">
                            <div className="col-sm-6">
                                <h1>Menu</h1>
                            </div>

                            <div className="col-sm-6">
                                <ol className="breadcrumb float-sm-right">
                                    <li className="breadcrumb-item">
                                        <a href="/dashboard">Home</a>
                                    </li>
                                    <li className="breadcrumb-item active">Menus</li>
                                </ol>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Main Content */}
                <section className="content">
                    <div className="container-fluid">
                        <div className="row">
                            <div className="col-12">
                                <div className="card">
                                    <div className="card-header">
                                        <Button
                                            className="btn-primary btn-sm"
                                            data-toggle="modal"
                                            data-target="#addMenuModal"
                                        >
                                            <i className="fas fa-plus mr-1"></i>
                                            Add Menu
                                        </Button>
                                    </div>

                                    <div className="card-body">
                                        {/* Filter Section */}
                                        <div className="row mb-3" onChange={handleFilters}>

                                            <div className="col-md-6">
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    placeholder="Search menu"
                                                    name='search'
                                                />
                                            </div>

                                            <div className="col-md-3">
                                                <select className="form-control" name='status'>
                                                    <option value="">All Status</option>
                                                    <option value="1">Active</option>
                                                    <option value="0">Passive</option>
                                                </select>
                                            </div>

                                            <div className="col-md-3">
                                                <select className="form-control" name='menuType'>
                                                    <option value="">All Menus</option>
                                                    <option value="main">Main Menus</option>
                                                    <option value="sub">Submenus</option>
                                                </select>
                                            </div>

                                        </div>
                                        {/* End Filter Section */}
                                        <DataTable
                                            keyField="menuIdentifier"
                                            columns={columns}
                                            data={data}
                                            pagination
                                            responsive
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* <!-- /Add Modalbegin --> */}
                        <div className="modal fade" id="addMenuModal" tabIndex="-1" aria-labelledby="addMenuModalLabel" aria-hidden="true" style={{ paddingRight: '15px' }}>
                            <div className="modal-dialog">
                                <div className="modal-content">
                                    <div className="modal-header">
                                        <h5 className="modal-title" id="exampleModalLabel">Add new menu item</h5>
                                        <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                                            <span aria-hidden="true">&times;</span>
                                        </button>
                                    </div>
                                    <div className="modal-body">
                                        <form onChange={handleForm} onSubmit={(e) => { e.preventDefault(); }}>
                                            <div className="form-group">
                                                <label htmlFor="title">Title</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    id="title"
                                                    name="title"
                                                    placeholder="Enter title"
                                                    value={formData.title}
                                                />
                                                <p className="text-danger">
                                                    {errors.title}
                                                </p>
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor="url">Url</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    id="url"
                                                    name="url"
                                                    placeholder="Enter url"
                                                    value={formData.url}
                                                />
                                                <p className="text-danger">
                                                    {errors.url}
                                                </p>
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor="icon">Icon</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    id="icon"
                                                    name="icon"
                                                    placeholder="Enter icon"
                                                    value={formData.icon}
                                                />
                                                <p className="text-danger">
                                                    {errors.icon}
                                                </p>
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor="parent_id">Parent Menu</label>
                                                <select
                                                    className="form-control"
                                                    id="parent_id"
                                                    name="parent_id"
                                                    value={formData.parent_id}
                                                    onChange={handleSelect}
                                                >
                                                    <option value="">None</option>
                                                    {menus.map((item) => (
                                                        item.parent_id === null ? <option value={item.id}>{item.title}</option> : ''
                                                    ))}
                                                </select>
                                                <p className="text-danger">
                                                    {errors.parent_id}
                                                </p>
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor="sort_order">Sort Order</label>
                                                <input
                                                    type="number"
                                                    className="form-control"
                                                    id="sort_order"
                                                    name="sort_order"
                                                    placeholder="Sort order"
                                                    value={formData.sort_order}
                                                />
                                                <p className="text-danger">
                                                    {errors.sort_order}
                                                </p>
                                            </div>
                                            <div className="form-group">
                                                <div className="custom-control custom-checkbox">
                                                    <input
                                                        type="checkbox"
                                                        className="custom-control-input"
                                                        id="status"
                                                        name="status"
                                                        onChange={handleCheck}
                                                        checked={formData.status}
                                                    />
                                                    <label className="custom-control-label" htmlFor="status">
                                                        Active
                                                    </label>
                                                    <p className="text-danger">
                                                        {errors.status}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="modal-footer">
                                                <Button className="btn-secondary" data-dismiss="modal" onClick={() => { setErrors({}) }}>Close</Button>
                                                <Button className="btn-primary" onClick={addMenu}>Add</Button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* <!-- /Add ModalEnd --> */}
                        {/* <!-- /Edit Modalbegin --> */}
                        <div className="modal fade" id="editMenuModal" tabIndex="-1" aria-labelledby="editMenuModalLabel" aria-hidden="true" style={{ paddingRight: '15px' }}>
                            <div className="modal-dialog">
                                <div className="modal-content">
                                    <div className="modal-header">
                                        <h5 className="modal-title" id="editMenuModalLabel">Edit menu item</h5>
                                        <button type="button" className="close" data-dismiss="modal" aria-label="Close">
                                            <span aria-hidden="true">&times;</span>
                                        </button>
                                    </div>
                                    <div className="modal-body">
                                        <form onChange={handleForm} onSubmit={(e) => { e.preventDefault(); }}>
                                            <div className="form-group">
                                                <label htmlFor="title">Title</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    id="title"
                                                    name="title"
                                                    placeholder="Enter title"
                                                    value={formData.title}
                                                />
                                                <p className="text-danger">
                                                    {errors.title}
                                                </p>
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor="url">Url</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    id="url"
                                                    name="url"
                                                    placeholder="Enter url"
                                                    value={formData.url}
                                                />
                                                <p className="text-danger">
                                                    {errors.url}
                                                </p>
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor="icon">Icon</label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    id="icon"
                                                    name="icon"
                                                    placeholder="Enter icon"
                                                    value={formData.icon}
                                                />
                                                <p className="text-danger">
                                                    {errors.icon}
                                                </p>
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor="parent_id">Parent Menu</label>
                                                <select
                                                    className="form-control"
                                                    id="parent_id"
                                                    name="parent_id"
                                                    value={formData.parent_id}
                                                    onChange={handleSelect}
                                                >
                                                    <option value="">None</option>
                                                    {menus.map((item) => (
                                                        item.parent_id === null ? <option value={item.id}>{item.title}</option> : ''
                                                    ))}
                                                </select>
                                                <p className="text-danger">
                                                    {errors.parent_id}
                                                </p>
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor="sort_order">Sort Order</label>
                                                <input
                                                    type="number"
                                                    className="form-control"
                                                    id="sort_order"
                                                    name="sort_order"
                                                    placeholder="Sort order"
                                                    value={formData.sort_order}
                                                />
                                                <p className="text-danger">
                                                    {errors.sort_order}
                                                </p>
                                            </div>
                                            <div className="form-group">
                                                <div className="custom-control custom-checkbox">
                                                    <input
                                                        type="checkbox"
                                                        className="custom-control-input"
                                                        id="status"
                                                        name="status"
                                                        onChange={handleCheck}
                                                        checked={formData.status}
                                                    />
                                                    <label className="custom-control-label" htmlFor="status">
                                                        Active
                                                    </label>
                                                    <p className="text-danger">
                                                        {errors.status}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="modal-footer">
                                                <Button className="btn-secondary" data-dismiss="modal" onClick={() => { setErrors({}) }}>Close</Button>
                                                <Button className="btn-primary" onClick={() => editMenu(menu.id)}>Update</Button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* <!-- /Edit ModalEnd --> */}
                    </div>
                </section>
            </div>

        </>

    )
}