import "./config/env"
import {app} from "./app";

const PORT = process.env.PORT || 4000

const start = () => {
    app.listen(PORT, () => {
        console.log(`Server started on port: ${PORT}`)
    })
}

start()