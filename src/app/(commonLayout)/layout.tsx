import { Navbar } from "@/components/layout/Navbar";

export default function({children}: {children: React.ReactNode}){
    return(
        <div>
            <Navbar></Navbar>

            {children}
        </div>
    )
}