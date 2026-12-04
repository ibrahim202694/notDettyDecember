public class SplitString {
    public static void main(String[] args) {

        String string = "I love programming";
        String[] words = new String[3];

        String word = "";
        int index = 0;

        for (int i = 0; i < string.length(); i++) {

            if (string.charAt(i) != ' ') {
                word += string.charAt(i);
            } else {
                words[index] = word;
                index++;
                word = "";
            }
        }
        words[index] = word;

        for (int i = 0; i < words.length; i++) {
            System.out.println(words[i]);
        }
    }
}
