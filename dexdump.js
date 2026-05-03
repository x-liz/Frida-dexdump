let dexlist = []
let defineClass_ = Module.findExportByName("libart.so","_ZN3art11ClassLinker11DefineClassEPNS_6ThreadEPKcmNS_6HandleINS_6mirror11ClassLoaderEEERKNS_7DexFileERKNS_3dex8ClassDefE")
console.log(defineClass_)
function tk(packname){
    let dexbase,dexsize;
    Interceptor.attach(defineClass_,{
        onEnter:function (args){
            dexbase = (ptr(args[5]).add(Process.pointerSize)).readPointer()
            dexsize = (ptr(args[5]).add(Process.pointerSize * 2)).readInt()

        },
        onLeave:function (){
            var file_path = `/data/data/${packname}/` +"base_" +dexbase + ".dex";
            if(!dexlist.includes(file_path)){
                dexlist.push(file_path)
                var file_handle = new File(file_path, "wb");
                var libso_buffer = ptr(dexbase).readByteArray(dexsize);
                file_handle.write(libso_buffer);
                file_handle.flush();
                file_handle.close();
                console.log("[dump]:", file_path);
            }
        }
    })
}
