import React from 'react';
import { useParams } from 'react-router-dom';
import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';
import Header from '../../../Home/Header/Header';
import Footer from '../../../Shared/Footer/Footer';
// import Header from '../../../Shared/Header/Header';
// import Footer from '../../../Shared/Footer/Footer';
const RoomPage = () => {

    const {roomId}=useParams();


    const myMeeting=async (element) =>{
        const appID = 1639526062 ;
        const serverSecret = "4751e53c903286d2cdb73486d1a6dd1b";
        const kitToken= ZegoUIKitPrebuilt.generateKitTokenForTest(
            appID,
            serverSecret,
            roomId,
            Date.now().toString(),
            "tamal"
        );
        const zp = ZegoUIKitPrebuilt.create(kitToken);
        zp.joinRoom({
            container:element,
            scenario: {
                mode: ZegoUIKitPrebuilt.VideoConference,
               },
        })
    }
    return (
       <div style={{background:"honeydew"}}>
        <Header></Header>
         <h3 className='mt-5 mb-5' style={{color:"black", fontSize:"25px"}}>This is the video call Session</h3>
        <div>
            <div ref={myMeeting} />
        </div>

        <Footer></Footer>
       </div>
    );
};

export default RoomPage;