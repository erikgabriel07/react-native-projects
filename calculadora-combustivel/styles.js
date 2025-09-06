import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#313131',
        alignItems: 'center',
        justifyContent: 'center',
    },

    image: {
        width: 300,
        height: 300,
        margin: 10
    },

    title: {
        fontSize: 30,
        color: '#fff',
        margin: 10,
        textAlign: 'center',
        fontFamily: 'sans-serif',
        fontWeight: 'bold'
    },

    input: {
        fontSize: 20,
        width: 350,
        color: '#000',
        backgroundColor: '#fff',
        borderRadius: 6,
        boxSizing: "border-box",
        margin: 5
    },

    button: {
        padding: 10,
        margin: 5,
        width: 350,
        borderRadius: 6,
        boxSizing: "border-box",
        backgroundColor: '#fdd835',
    },

    buttonText: {
        fontSize: 16,
        textAlign: "center",
        fontWeight: 'bold'
    }
});