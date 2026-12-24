#include <jni.h>
#include "share-tcp-socket.h"

extern "C"
JNIEXPORT jdouble JNICALL
Java_com_share_tcpsocket_TcpSocketModule_nativeMultiply(JNIEnv *env, jclass type, jdouble a, jdouble b) {
    return share_tcpsocket::multiply(a, b);
}
