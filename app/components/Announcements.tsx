import Image from "next/image";

const Announcements = () => {
    return (
        <div className="bg-white p-4 rounded-md">
            <div className="flex items-center justify-between">
                <h1 className="text-xl font-semibold">Announcements</h1>
                <span className="text-xs text-gray-400">View All</span>

            </div>
            <div className="flex- flex-col gap-4 mt-4">

                <div className="bg-tooskylight rounded-md p-4">
                    <div className="flex items-center justify-between">
                        <h2 className="font-medium">jdbdbcjbdcsbcscbd</h2>
                        <span className="text-xs text-gray-400 bg-white rounded-md px-1 py-1">20205/020202</span>
                    </div>
                    <p className="text-sm text-gray-400 mt-1">
                        jbcjsdbxjcbziscnsc kscskcskskc
                    </p>
                </div>

                <div className="bg-toopurplelight rounded-md p-4">
                    <div className="flex items-center justify-between">
                        <h2 className="font-medium">jdbdbcjbdcsbcscbd</h2>
                        <span className="text-xs text-gray-400 bg-white rounded-md px-1 py-1">20205/020202</span>
                    </div>
                    <p className="text-sm text-gray-400 mt-1">
                        bdscpsmcnscskcm scnsocmsconscjs
                    </p>
                </div>

                <div className="bg-tooyellowlight rounded-md p-4">
                    <div className="flex items-center justify-between">
                        <h2 className="font-medium">jdbdbcjbdcsbcscbd</h2>
                        <span className="text-xs text-gray-400 bg-white rounded-md px-1 py-1">20205/020202</span>
                    </div>
                    <p className="text-sm txt-gray-400 mt-1">
                        sidcasincoascnas scns csdcbsicn sd
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Announcements