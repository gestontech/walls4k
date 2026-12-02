import React, {useMemo,useRef,useState,useEffect} from 'react';
import {View,Text,TextInput,ScrollView,Pressable,StatusBar,Modal,Dimensions,Animated,Platform,Alert} from 'react-native';
import {LinearGradient} from 'expo-linear-gradient';
import * as MediaLibrary from 'expo-media-library';
import * as Haptics from 'expo-haptics';
import {captureRef} from 'react-native-view-shot';
import {SafeAreaView} from 'react-native-safe-area-context';

const W=Dimensions.get('window').width;
const CATS=['Tous','Nature','Espace','Abstrait','Minimal','Sombre'];
const NAMES={
 Nature:['Aurore','Forêt','Océan','Lagon','Prairie','Crépuscule','Montagne','Désert','Rivière','Brume'],
 Espace:['Nébuleuse','Galaxie','Éclipse','Cosmos','Comète','Orbite','Supernova','Voie lactée','Pulsar','Horizon stellaire'],
 Abstrait:['Fluide','Prisme','Vagues','Spirale','Néon','Cristal','Onde','Mosaïque','Aura','Kaléidoscope'],
 Minimal:['Brume','Sable','Menthe','Nuage','Lin','Pastel','Perle','Aube','Calme','Opale'],
 Sombre:['Onyx','Minuit','Braise','Cendre','Ombre noire','Obsidienne','Nuit','Charbon','Abysse','Ébène']
};
const PALETTES={
 Nature:[['#061D20','#0B5960','#7CC8A0'],['#102A22','#28634A','#B5D6A0'],['#071B35','#087E9B','#B1E8E4']],
 Espace:[['#050817','#171B52','#A65CFF'],['#080B25','#273A83','#F06BAA'],['#050511','#34205D','#52B9E8']],
 Abstrait:[['#11102B','#6748C7','#26C6C8'],['#160B26','#C13D85','#FFB86B'],['#071B35','#2356B5','#5CE1D6']],
 Minimal:[['#D9E0E8','#B8C9D1','#F4D9C6'],['#E7DDCE','#C6B49D','#F8F1E7'],['#D5E4DF','#A8C9C0','#F3F0E8']],
 Sombre:[['#05060D','#151B2C','#5B315D'],['#08090D','#30313C','#A34C38'],['#080B16','#1D2940','#435D7A']]
};
const ITEMS=CATS.slice(1).flatMap((cat,ci)=>Array.from({length:60},(_,i)=>({id:ci*60+i,name:`${NAMES[cat][i%10]} ${Math.floor(i/10)+1}`,cat,colors:PALETTES[cat][i%PALETTES[cat].length],tag:i%23===7?'NOUVEAU':i%17===3?'TENDANCE':''})));
function Wall({item,large=false,animated=false,viewRef}) {
 const pulse=useRef(new Animated.Value(0)).current;
 useEffect(()=>{if(!animated)return;const a=Animated.loop(Animated.sequence([Animated.timing(pulse,{toValue:1,duration:2600,useNativeDriver:true}),Animated.timing(pulse,{toValue:0,duration:2600,useNativeDriver:true})]));a.start();return()=>a.stop()},[animated]);
 const shift=pulse.interpolate({inputRange:[0,1],outputRange:[-22,22]});
 return <View ref={viewRef} collapsable={false} style={{flex:1,overflow:'hidden',backgroundColor:item.colors[0]}}>
  <LinearGradient colors={item.colors} start={{x:0,y:0}} end={{x:1,y:1}} style={{position:'absolute',left:0,right:0,top:0,bottom:0}}/>
  <Animated.View style={{position:'absolute',width:large?W*.9:W*.65,height:large?W*.9:W*.65,borderRadius:999,backgroundColor:'#FFFFFF',opacity:.10,top:'13%',left:'8%',transform:[{translateX:shift},{scale:pulse.interpolate({inputRange:[0,1],outputRange:[.88,1.18]})}]}}/>
  <Animated.View style={{position:'absolute',width:large?W*.65:W*.45,height:large?W*.65:W*.45,borderRadius:999,backgroundColor:item.colors[2],opacity:.28,bottom:'16%',right:'-10%',transform:[{translateX:Animated.multiply(shift,-1)},{scale:pulse.interpolate({inputRange:[0,1],outputRange:[1.15,.85]})}]}}/>
  {[0,1,2,3].map(n=><View key={n} style={{position:'absolute',width:'115%',height:large?W*.3:W*.17,borderRadius:999,borderWidth:1,borderColor:'#FFFFFF30',top:`${23+n*13}%`,left:`${-12+n*5}%`,transform:[{rotate:`${-24+n*12}deg`} ]}}/>)}
  <LinearGradient colors={['#00000000','#00000022','#00000070']} style={{position:'absolute',left:0,right:0,bottom:0,height:'38%'}}/>
 </View>
}
function Chip({label,active,onPress}){return <Pressable onPress={onPress} style={{paddingHorizontal:15,paddingVertical:10,borderRadius:22,backgroundColor:active?'#7757F5':'#171D2B',marginRight:8}}><Text style={{color:'white',fontWeight:active?'700':'500'}}>{label}</Text></Pressable>}
export default function App(){
 const [cat,setCat]=useState('Tous'),[query,setQuery]=useState(''),[tab,setTab]=useState('Découvrir'),[favs,setFavs]=useState([]),[selected,setSelected]=useState(null),[animated,setAnimated]=useState(false),[privacy,setPrivacy]=useState(false);
 const art=useRef(null);
 const filtered=useMemo(()=>ITEMS.filter(x=>(cat==='Tous'||x.cat===cat)&&(!query||`${x.name} ${x.cat}`.toLowerCase().includes(query.toLowerCase()))&&(tab!=='Favoris'||favs.includes(x.id))),[cat,query,tab,favs]);
 const open=(item)=>{Haptics.selectionAsync();setSelected(item);setAnimated(false)};
 const toggleFav=()=>setFavs(old=>old.includes(selected.id)?old.filter(x=>x!==selected.id):[...old,selected.id]);
 const save=async()=>{try{const {status}=await MediaLibrary.requestPermissionsAsync(true);if(status!=='granted'){Alert.alert('Autorisation nécessaire','Autorise Walls 4K à enregistrer les images dans ta galerie.');return;}const uri=await captureRef(art,{format:'png',quality:1,result:'tmpfile',width:2160,height:3840});await MediaLibrary.saveToLibraryAsync(uri);Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);Alert.alert('Enregistré','Ton fond d’écran est dans la galerie.');}catch(e){Alert.alert('Export impossible',String(e?.message||e));}};
 const random=()=>open(ITEMS[Math.floor(Math.random()*ITEMS.length)]);
 return <SafeAreaView style={{flex:1,backgroundColor:'#080B16'}}><StatusBar barStyle="light-content"/>
 <View style={{paddingHorizontal:18,paddingTop:8,paddingBottom:12,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}>
  <Text style={{fontSize:29,fontWeight:'900',color:'white',letterSpacing:-1}}>Walls<Text style={{color:'#8C72FF'}}>4K</Text></Text><Pressable onPress={()=>setPrivacy(true)} style={{backgroundColor:'#1B2032',padding:9,borderRadius:12}}><Text style={{color:'#BFC5D6',fontSize:11,fontWeight:'800'}}>À PROPOS · 4K</Text></Pressable>
 </View>
 <View style={{marginHorizontal:16,backgroundColor:'#151B29',borderRadius:15,paddingHorizontal:14,marginBottom:14}}><TextInput value={query} onChangeText={setQuery} placeholder="Rechercher un fond d’écran…" placeholderTextColor="#818BA2" style={{height:48,color:'white',fontSize:15}}/></View>
 <View style={{paddingLeft:16,marginBottom:12}}><ScrollView horizontal showsHorizontalScrollIndicator={false}>{CATS.map(c=><Chip key={c} label={c} active={cat===c} onPress={()=>{setCat(c);setTab('Découvrir')}}/>)}</ScrollView></View>
 <View style={{flexDirection:'row',justifyContent:'space-between',alignItems:'center',paddingHorizontal:18,paddingBottom:10}}><Text style={{fontSize:17,fontWeight:'800',color:'white'}}>{tab==='Favoris'?'Mes favoris':'Découvrir'}</Text><Text style={{color:'#8F9AB1',fontSize:12}}>{filtered.length} fonds</Text></View>
 <ScrollView contentContainerStyle={{paddingHorizontal:14,paddingBottom:100}}><View style={{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between'}}>
 {filtered.map((item,i)=><Pressable key={item.id} onPress={()=>open(item)} style={{width:(W-40)/2,height:(W-40)/2*1.78,marginBottom:12,borderRadius:18,overflow:'hidden',backgroundColor:'#161D2B'}}>
  <Wall item={item}/>{!!item.tag&&<Text style={{position:'absolute',top:9,left:9,backgroundColor:'#6D53E8',color:'white',fontSize:9,fontWeight:'900',padding:6,borderRadius:8}}>{item.tag}</Text>}
  <Text style={{position:'absolute',bottom:10,left:10,color:'white',fontSize:12,fontWeight:'800'}}>{item.name}</Text><Text style={{position:'absolute',bottom:10,right:10,color:'#FFFFFFB0',fontSize:10}}>4K</Text>
 </Pressable>)}
 {filtered.length===0&&<Text style={{color:'#A7B0C2',padding:25}}>Aucun fond trouvé.</Text>}
 </View></ScrollView>
 <View style={{position:'absolute',bottom:0,left:0,right:0,backgroundColor:'#111827',borderTopWidth:1,borderTopColor:'#FFFFFF12',paddingTop:10,paddingBottom:12,flexDirection:'row',justifyContent:'space-around'}}>
 {['Découvrir','Favoris','Surprise'].map((t,i)=><Pressable key={t} onPress={()=>{if(t==='Surprise')random();else setTab(t)}} style={{alignItems:'center',minWidth:80}}><Text style={{fontSize:20,color:tab===t?'#9B86FF':'#8993A8'}}>{['⌂','♥','✦'][i]}</Text><Text style={{fontSize:11,color:tab===t?'#BBAEFF':'#8993A8',fontWeight:'700'}}>{t}</Text></Pressable>)}
 </View>
 <Modal visible={!!selected} animationType="slide" onRequestClose={()=>setSelected(null)} statusBarTranslucent>
 {selected&&<View style={{flex:1,backgroundColor:'#080B16'}}>
  <View ref={art} collapsable={false} style={{position:'absolute',top:0,left:0,right:0,bottom:0}}><Wall item={selected} large animated={animated}/></View>
  <SafeAreaView style={{flex:1,justifyContent:'space-between',padding:18}}>
   <View style={{flexDirection:'row',justifyContent:'space-between'}}><Pressable onPress={()=>setSelected(null)} style={{backgroundColor:'#0008',padding:12,borderRadius:30}}><Text style={{color:'white',fontSize:18}}>✕</Text></Pressable><Pressable onPress={()=>setAnimated(v=>!v)} style={{backgroundColor:animated?'#7757F5':'#0008',padding:12,borderRadius:30}}><Text style={{color:'white',fontWeight:'800'}}>✦ {animated?'Animation active':'Aperçu animé'}</Text></Pressable></View>
   <View><Text style={{color:'white',fontSize:26,fontWeight:'900'}}>{selected.name}</Text><Text style={{color:'#E1E5F0',marginTop:5,marginBottom:16}}>{selected.cat} · 4K UHD · Portrait</Text>
    <View style={{flexDirection:'row',alignItems:'center'}}>
     <Pressable onPress={toggleFav} style={{backgroundColor:'#0008',padding:16,borderRadius:15,marginRight:9}}><Text style={{color:'white',fontSize:20}}>{favs.includes(selected.id)?'♥':'♡'}</Text></Pressable>
     <Pressable onPress={save} style={{flex:1,backgroundColor:'#7757F5',padding:17,borderRadius:15,alignItems:'center'}}><Text style={{color:'white',fontSize:15,fontWeight:'900'}}>↓ Enregistrer en 4K</Text></Pressable>
    </View>
   </View>
  </SafeAreaView>
 </View>}
 </Modal>
 <Modal visible={privacy} animationType="fade" transparent onRequestClose={()=>setPrivacy(false)}>
  <View style={{flex:1,backgroundColor:'#000B',justifyContent:'center',padding:20}}>
   <View style={{backgroundColor:'#151B29',borderRadius:22,padding:22,maxHeight:'82%'}}>
    <Text style={{color:'white',fontSize:22,fontWeight:'900',marginBottom:12}}>Confidentialité</Text>
    <ScrollView>
     <Text style={{color:'#D8DEEA',fontSize:14,lineHeight:22}}>
      Walls 4K fonctionne sans compte utilisateur. L’application ne collecte pas de données personnelles, ne diffuse pas de publicité et n’intègre pas d’outil d’analyse ou de suivi dans cette version. Les recherches et favoris restent dans la mémoire de l’application et ne sont pas envoyés à un serveur.{"\n\n"}
      Lorsque vous choisissez « Enregistrer en 4K », l’application demande l’autorisation système nécessaire pour enregistrer l’image dans la photothèque de votre appareil. L’image est créée localement. Walls 4K ne lit pas vos photos personnelles.{"\n\n"}
      Aucune donnée n’est vendue ni transmise à des tiers par l’application. Vous pouvez retirer l’autorisation d’accès aux photos depuis les réglages de votre appareil. La désinstallation supprime les données locales de l’application.{"\n\n"}
      Pour toute question relative à la confidentialité : gestontech@gmail.com
     </Text>
    </ScrollView>
    <Pressable onPress={()=>setPrivacy(false)} style={{marginTop:18,backgroundColor:'#7757F5',padding:15,borderRadius:14,alignItems:'center'}}><Text style={{color:'white',fontWeight:'900'}}>Fermer</Text></Pressable>
   </View>
  </View>
 </Modal>
 </SafeAreaView>
}
